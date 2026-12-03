"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GripVertical, ImagePlus, Trash2 } from "lucide-react";

const MAX_IMAGES = 10;

type ExistingImage = {
  id: string;
  kind: "existing";
  path: string;
  preview: string;
  name: string;
};

type NewImage = {
  id: string;
  kind: "new";
  file: File;
  preview: string;
  name: string;
};

type ImageItem = ExistingImage | NewImage;

export function ProductImageUploader({
  existingPaths,
  serverError,
}: {
  existingPaths: string[];
  serverError?: string;
}) {
  const [items, setItems] = useState<ImageItem[]>(() =>
    existingPaths.map((path) => ({
      id: `existing:${path}`,
      kind: "existing" as const,
      path,
      preview: path,
      name: path.split("/").at(-1) ?? "Изображение",
    })),
  );
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [clientError, setClientError] = useState<string>();
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrls = useRef(new Set<string>());

  useEffect(() => {
    const urls = objectUrls.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function syncFiles(nextItems: ImageItem[]) {
    if (!inputRef.current) return;
    const transfer = new DataTransfer();
    nextItems.forEach((item) => {
      if (item.kind === "new") transfer.items.add(item.file);
    });
    inputRef.current.files = transfer.files;
  }

  function applyItems(nextItems: ImageItem[]) {
    setItems(nextItems);
    syncFiles(nextItems);
  }

  function addFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
    if (!files.length) return;

    if (items.length + files.length > MAX_IMAGES) {
      setClientError(`У товара может быть не больше ${MAX_IMAGES} фотографий`);
      return;
    }

    const additions: NewImage[] = files.map((file) => {
      const preview = URL.createObjectURL(file);
      objectUrls.current.add(preview);
      return {
        id: `new:${crypto.randomUUID()}`,
        kind: "new",
        file,
        preview,
        name: file.name,
      };
    });

    setClientError(undefined);
    applyItems([...items, ...additions]);
  }

  function removeItem(id: string) {
    const item = items.find((candidate) => candidate.id === id);
    if (item?.kind === "new") {
      URL.revokeObjectURL(item.preview);
      objectUrls.current.delete(item.preview);
    }
    applyItems(items.filter((candidate) => candidate.id !== id));
    setClientError(undefined);
  }

  function moveItem(targetId: string) {
    if (!draggedId || draggedId === targetId) return;
    const from = items.findIndex((item) => item.id === draggedId);
    const to = items.findIndex((item) => item.id === targetId);
    if (from < 0 || to < 0) return;

    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    applyItems(next);
    setDraggedId(null);
  }

  return (
    <div>
      <input
        ref={inputRef}
        className="sr-only"
        name="images"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple
        onChange={(event) => addFiles(event.currentTarget.files ?? [])}
      />
      <input name="imageOrder" type="hidden" value={JSON.stringify(items.map((item) => item.id))} />
      {items.map((item) =>
        item.kind === "existing" ? (
          <input key={`path:${item.id}`} name="existingImagePaths" type="hidden" value={item.path} />
        ) : (
          <input key={`id:${item.id}`} name="newImageIds" type="hidden" value={item.id} />
        ),
      )}

      <div
        className="mt-2 flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.025] px-5 py-6 text-center transition hover:border-primary/45 hover:bg-primary/[0.04]"
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          addFiles(event.dataTransfer.files);
        }}
      >
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <ImagePlus className="size-5" />
        </span>
        <span className="mt-3 text-sm font-medium text-white">Выбрать или перетащить фотографии</span>
        <span className="mt-1 text-xs text-white/35">JPG, PNG, WebP или AVIF · до 5 МБ · максимум 10 файлов</span>
      </div>

      {clientError || serverError ? (
        <p className="mt-1.5 text-xs text-red-300">{clientError ?? serverError}</p>
      ) : null}

      {items.length ? (
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/35">Фотографии · {items.length}/10</p>
            <p className="text-xs text-white/30">Перетащите для сортировки</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <article
                className={`group overflow-hidden rounded-xl border bg-white/[0.025] transition ${draggedId === item.id ? "border-primary/70 opacity-50" : "border-white/10 hover:border-white/25"}`}
                draggable
                key={item.id}
                onDragStart={(event) => {
                  setDraggedId(item.id);
                  event.dataTransfer.effectAllowed = "move";
                }}
                onDragEnd={() => setDraggedId(null)}
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  moveItem(item.id);
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-black/20">
                  <Image src={item.preview} alt={`Фото товара ${index + 1}`} fill unoptimized className="pointer-events-none object-cover" />
                  {index === 0 ? (
                    <span className="absolute left-2 top-2 rounded-md bg-black/75 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white">Обложка</span>
                  ) : null}
                  <button
                    className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-lg bg-black/75 text-white/70 transition hover:bg-red-500 hover:text-white"
                    type="button"
                    aria-label={`Удалить ${item.name}`}
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2 px-3 py-2.5">
                  <GripVertical className="size-4 shrink-0 cursor-grab text-white/30 active:cursor-grabbing" />
                  <span className="min-w-0 flex-1 truncate text-xs text-white/55">{item.name}</span>
                  <span className="text-[10px] tabular-nums text-white/25">{index + 1}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      <p className="mt-3 text-xs text-white/35">Первая фотография в списке станет обложкой.</p>
    </div>
  );
}
