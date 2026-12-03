import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import { resolve, sep } from "node:path";

export const MAX_PRODUCT_IMAGES = 10;
export const MAX_PRODUCT_IMAGE_SIZE = 5 * 1024 * 1024;

const uploadDirectory = resolve(process.cwd(), "public/uploads/products");
const allowedTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
]);

export class ProductImageError extends Error {}

export async function saveProductImages(files: File[]) {
  if (files.length > MAX_PRODUCT_IMAGES) {
    throw new ProductImageError(`Можно загрузить не больше ${MAX_PRODUCT_IMAGES} изображений`);
  }

  for (const file of files) {
    if (!allowedTypes.has(file.type)) {
      throw new ProductImageError("Поддерживаются только JPG, PNG, WebP и AVIF");
    }

    if (file.size > MAX_PRODUCT_IMAGE_SIZE) {
      throw new ProductImageError(`Файл «${file.name}» больше 5 МБ`);
    }
  }

  if (!files.length) return [];

  await mkdir(uploadDirectory, { recursive: true });
  const savedPaths: string[] = [];

  try {
    for (const file of files) {
      const extension = allowedTypes.get(file.type)!;
      const fileName = `${randomUUID()}.${extension}`;
      const publicPath = `/uploads/products/${fileName}`;

      await writeFile(resolve(uploadDirectory, fileName), Buffer.from(await file.arrayBuffer()));
      savedPaths.push(publicPath);
    }
  } catch (error) {
    await removeProductImageFiles(savedPaths);
    throw error;
  }

  return savedPaths;
}

export async function removeProductImageFiles(publicPaths: string[]) {
  await Promise.all(
    publicPaths.map(async (publicPath) => {
      const absolutePath = resolve(process.cwd(), "public", publicPath.replace(/^\/+/, ""));

      if (!absolutePath.startsWith(`${uploadDirectory}${sep}`)) return;

      try {
        await unlink(absolutePath);
      } catch (error) {
        if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) {
          console.error(`Не удалось удалить изображение ${publicPath}`, error);
        }
      }
    }),
  );
}
