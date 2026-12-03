"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";

import {
  createProductAction,
  updateProductAction,
  type ProductFormState,
} from "@/app/admin/actions";
import { AdminSelect } from "@/components/admin/admin-select";
import { ProductImageUploader } from "@/components/admin/product-image-uploader";
import { slugify } from "@/lib/slug";

type ProductFormProduct = {
  id: string;
  title: string;
  slug: string;
  sku: string | null;
  series: string | null;
  badgeLabel: string | null;
  status: "draft" | "published" | "archived";
  availability: "in_stock" | "to_order" | "sold_out";
  priceRub: number;
  oldPriceRub: number | null;
  shortDescription: string | null;
  description: string | null;
  cpu: string | null;
  cpuShort: string | null;
  gpu: string | null;
  gpuShort: string | null;
  motherboard: string | null;
  motherboardShort: string | null;
  memory: string | null;
  memoryShort: string | null;
  storage: string | null;
  storageShort: string | null;
  caseName: string | null;
  caseNameShort: string | null;
  powerSupply: string | null;
  powerSupplyShort: string | null;
  cooling: string | null;
  coolingShort: string | null;
  operatingSystem: string | null;
  warrantyMonths: number;
  specifications: Record<string, string>;
  avitoUrl: string | null;
  isFeatured: boolean;
  sortOrder: number;
  imagePaths: string[];
};

const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-primary/55 focus:ring-4 focus:ring-primary/10";
const textareaClass = `${inputClass} h-auto min-h-28 py-3 leading-6`;

function FieldError({ state, name }: { state: ProductFormState; name: string }) {
  const message = state?.fieldErrors?.[name]?.[0];
  return message ? <span className="mt-1.5 block text-xs text-red-300">{message}</span> : null;
}

function Field({
  label,
  name,
  defaultValue,
  state,
  type = "text",
  placeholder,
  maxLength,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  state: ProductFormState;
  type?: string;
  placeholder?: string;
  maxLength?: number;
}) {
  return (
    <label className="block text-sm text-white/65">
      {label}
      <input
        className={inputClass}
        name={name}
        type={type}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        maxLength={maxLength}
      />
      <FieldError state={state} name={name} />
    </label>
  );
}

export function ProductForm({ product }: { product?: ProductFormProduct }) {
  const action = product
    ? updateProductAction.bind(null, product.id)
    : createProductAction;
  const [state, formAction, pending] = useActionState(action, undefined);
  const [title, setTitle] = useState(product?.title ?? "");
  const [sku, setSku] = useState(product?.sku ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(product));

  function generateSlug(nextTitle = title, nextSku = sku) {
    return slugify(`${nextTitle} ${nextSku}`);
  }

  return (
    <form action={formAction} className="pb-10">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link className="mb-4 inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white" href="/admin/products">
            <ArrowLeft className="size-4" /> К товарам
          </Link>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            {product ? "Редактирование товара" : "Новый товар"}
          </h1>
          <p className="mt-2 text-sm text-white/45">
            {product ? "Обновите характеристики и статус публикации." : "Заполните карточку новой сборки."}
          </p>
        </div>
        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-[#160a11] shadow-[0_12px_35px_rgba(0,0,0,0.35)] transition hover:bg-[#ff8fc9] disabled:cursor-wait disabled:opacity-70 sm:fixed sm:right-8 sm:top-8 sm:z-50 lg:right-10 xl:right-14"
          type="submit"
          disabled={pending}
        >
          {pending ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
          {pending ? "Сохраняем…" : "Сохранить"}
        </button>
      </div>

      {state?.error ? (
        <div className="mb-6 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">{state.error}</div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Основное</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-white/65">
                Название *
                <input
                  className={inputClass}
                  name="title"
                  value={title}
                  placeholder="CRAFT Phantom"
                  onChange={(event) => {
                    const nextTitle = event.target.value;
                    setTitle(nextTitle);
                    if (!slugEdited) setSlug(generateSlug(nextTitle, sku));
                  }}
                />
                <FieldError state={state} name="title" />
              </label>
              <label className="block text-sm text-white/65">
                Slug *
                <input
                  className={inputClass}
                  name="slug"
                  value={slug}
                  placeholder="craft-phantom"
                  onChange={(event) => {
                    setSlug(slugify(event.target.value));
                    setSlugEdited(true);
                  }}
                />
                <span className="mt-1.5 flex justify-end">
                  {slugEdited ? (
                    <button
                      className="text-xs text-primary/75 transition hover:text-primary"
                      type="button"
                      onClick={() => {
                        setSlug(generateSlug());
                        setSlugEdited(false);
                      }}
                    >
                      Сгенерировать заново
                    </button>
                  ) : (
                    <span className="text-xs text-white/30">Из названия и артикула</span>
                  )}
                </span>
              </label>
              <label className="block text-sm text-white/65">
                Артикул
                <input
                  className={inputClass}
                  name="sku"
                  value={sku}
                  placeholder="PC-001"
                  onChange={(event) => {
                    const nextSku = event.target.value;
                    setSku(nextSku);
                    if (!slugEdited) setSlug(generateSlug(title, nextSku));
                  }}
                />
                <FieldError state={state} name="sku" />
              </label>
              <Field label="Серия" name="series" defaultValue={product?.series} state={state} placeholder="Performance" />
              <Field label="Цена, ₽ *" name="priceRub" type="number" defaultValue={product?.priceRub ?? 0} state={state} />
              <Field label="Старая цена, ₽" name="oldPriceRub" type="number" defaultValue={product?.oldPriceRub} state={state} />
              <Field label="Бейдж" name="badgeLabel" defaultValue={product?.badgeLabel} state={state} placeholder="Максимум FPS" maxLength={40} />
            </div>
            <label className="mt-5 block text-sm text-white/65">
              Краткое описание
              <textarea className={textareaClass} name="shortDescription" defaultValue={product?.shortDescription ?? ""} />
              <FieldError state={state} name="shortDescription" />
            </label>
            <label className="mt-5 block text-sm text-white/65">
              Полное описание
              <textarea className={`${textareaClass} min-h-40`} name="description" defaultValue={product?.description ?? ""} />
              <FieldError state={state} name="description" />
            </label>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Комплектующие</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Процессор" name="cpu" defaultValue={product?.cpu} state={state} placeholder="AMD Ryzen 7 9800X3D" />
              <Field label="Процессор — кратко" name="cpuShort" defaultValue={product?.cpuShort} state={state} placeholder="Ryzen 7 9800X3D" />
              <Field label="Видеокарта" name="gpu" defaultValue={product?.gpu} state={state} placeholder="MSI GeForce RTX 5080 GAMING TRIO OC" />
              <Field label="Видеокарта — кратко" name="gpuShort" defaultValue={product?.gpuShort} state={state} placeholder="GeForce RTX 5080" />
              <Field label="Материнская плата" name="motherboard" defaultValue={product?.motherboard} state={state} />
              <Field label="Материнская плата — кратко" name="motherboardShort" defaultValue={product?.motherboardShort} state={state} />
              <Field label="Оперативная память" name="memory" defaultValue={product?.memory} state={state} placeholder="32 ГБ DDR5" />
              <Field label="Оперативная память — кратко" name="memoryShort" defaultValue={product?.memoryShort} state={state} placeholder="32 ГБ DDR5" />
              <Field label="Накопитель" name="storage" defaultValue={product?.storage} state={state} placeholder="2 ТБ NVMe" />
              <Field label="Накопитель — кратко" name="storageShort" defaultValue={product?.storageShort} state={state} placeholder="2 ТБ NVMe" />
              <Field label="Корпус" name="caseName" defaultValue={product?.caseName} state={state} />
              <Field label="Корпус — кратко" name="caseNameShort" defaultValue={product?.caseNameShort} state={state} />
              <Field label="Блок питания" name="powerSupply" defaultValue={product?.powerSupply} state={state} />
              <Field label="Блок питания — кратко" name="powerSupplyShort" defaultValue={product?.powerSupplyShort} state={state} />
              <Field label="Охлаждение" name="cooling" defaultValue={product?.cooling} state={state} />
              <Field label="Охлаждение — кратко" name="coolingShort" defaultValue={product?.coolingShort} state={state} />
              <Field label="Операционная система" name="operatingSystem" defaultValue={product?.operatingSystem} state={state} />
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Медиа и дополнительные данные</h2>
            <div className="mt-5">
              <p className="text-sm text-white/65">Фотографии товара</p>
              <ProductImageUploader
                existingPaths={product?.imagePaths ?? []}
                serverError={state?.fieldErrors?.images?.[0]}
              />
            </div>
            <div className="mt-5">
              <Field label="Ссылка на Avito" name="avitoUrl" type="url" defaultValue={product?.avitoUrl} state={state} />
            </div>
            <label className="mt-5 block text-sm text-white/65">
              Дополнительные характеристики (JSON)
              <textarea
                className={`${textareaClass} min-h-36 font-mono text-xs`}
                name="specifications"
                defaultValue={JSON.stringify(product?.specifications ?? {}, null, 2)}
              />
              <FieldError state={state} name="specifications" />
            </label>
          </section>
        </div>

        <aside className="space-y-6 xl:sticky xl:top-8 xl:self-start">
          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5">
            <h2 className="text-lg font-semibold">Публикация</h2>
            <label className="mt-5 block text-sm text-white/65">
              Статус
              <AdminSelect wrapperClassName="mt-2" name="status" defaultValue={product?.status ?? "draft"}>
                <option value="draft">Черновик</option>
                <option value="published">Опубликован</option>
                <option value="archived">В архиве</option>
              </AdminSelect>
            </label>
            <label className="mt-5 block text-sm text-white/65">
              Наличие
              <AdminSelect wrapperClassName="mt-2" name="availability" defaultValue={product?.availability ?? "to_order"}>
                <option value="in_stock">В наличии</option>
                <option value="to_order">Под заказ</option>
                <option value="sold_out">Нет в наличии</option>
              </AdminSelect>
            </label>
            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <input className="mt-0.5 size-4 accent-[#f06fb2]" name="isFeatured" type="checkbox" defaultChecked={product?.isFeatured} />
              <span>
                <span className="block text-sm font-medium">Показывать в избранном</span>
                <span className="mt-1 block text-xs leading-5 text-white/35">Товар можно выделить на главной.</span>
              </span>
            </label>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#111114] p-5">
            <h2 className="text-lg font-semibold">Настройки</h2>
            <div className="mt-5 space-y-5">
              <Field label="Порядок сортировки" name="sortOrder" type="number" defaultValue={product?.sortOrder ?? 0} state={state} />
              <Field label="Гарантия, месяцев" name="warrantyMonths" type="number" defaultValue={product?.warrantyMonths ?? 24} state={state} />
            </div>
          </section>
        </aside>
      </div>
    </form>
  );
}
