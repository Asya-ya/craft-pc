"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { db } from "@/db";
import {
  adminUsers,
  productAvailability,
  productImages,
  products,
  productStatuses,
} from "@/db/schema";
import {
  createAdminSession,
  deleteAdminSession,
  findOrProvisionAdmin,
  requireAdmin,
  verifyPassword,
} from "@/lib/admin-auth";
import {
  MAX_PRODUCT_IMAGES,
  ProductImageError,
  removeProductImageFiles,
  saveProductImages,
} from "@/lib/product-images";
import { slugify } from "@/lib/slug";

export type LoginState = { error?: string } | undefined;
export type ProductFormState =
  | { error?: string; fieldErrors?: Record<string, string[]> }
  | undefined;

const loginSchema = z.object({
  email: z.email("Введите корректный email").trim().toLowerCase(),
  password: z.string().min(8, "Пароль должен содержать минимум 8 символов"),
});

const optionalText = z.string().trim().transform((value) => value || null);
const optionalInteger = z.union([z.literal(""), z.coerce.number().int().min(0)]).transform((value) =>
  value === "" ? null : value,
);

const productSchema = z.object({
  title: z.string().trim().min(2, "Укажите название"),
  slug: z
    .string()
    .trim()
    .min(2, "Укажите адрес товара")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Используйте строчные латинские буквы, цифры и дефисы"),
  sku: optionalText,
  series: optionalText,
  badgeLabel: z
    .string()
    .trim()
    .max(40, "Бейдж должен быть не длиннее 40 символов")
    .transform((value) => value || null),
  status: z.enum(productStatuses),
  availability: z.enum(productAvailability),
  priceRub: z.coerce.number().int().min(0, "Цена не может быть отрицательной"),
  oldPriceRub: optionalInteger,
  shortDescription: optionalText,
  description: optionalText,
  cpu: optionalText,
  cpuShort: optionalText,
  gpu: optionalText,
  gpuShort: optionalText,
  motherboard: optionalText,
  motherboardShort: optionalText,
  memory: optionalText,
  memoryShort: optionalText,
  storage: optionalText,
  storageShort: optionalText,
  caseName: optionalText,
  caseNameShort: optionalText,
  powerSupply: optionalText,
  powerSupplyShort: optionalText,
  cooling: optionalText,
  coolingShort: optionalText,
  operatingSystem: optionalText,
  warrantyMonths: z.coerce.number().int().min(0),
  specifications: z.string(),
  avitoUrl: z.union([z.literal(""), z.url("Введите корректную ссылку")]).transform((value) => value || null),
  isFeatured: z.string().optional().transform((value) => value === "on"),
  sortOrder: z.coerce.number().int(),
});

function parseProductForm(formData: FormData) {
  const rawData = Object.fromEntries(formData);
  if (!String(rawData.slug ?? "").trim()) {
    rawData.slug = slugify(
      `${String(rawData.title ?? "")} ${String(rawData.sku ?? "")}`,
    );
  }
  const parsed = productSchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: false as const,
      state: { fieldErrors: parsed.error.flatten().fieldErrors },
    };
  }

  const data = parsed.data;
  let specifications: Record<string, string> = {};

  if (data.specifications.trim()) {
    try {
      const value: unknown = JSON.parse(data.specifications);
      if (!value || Array.isArray(value) || typeof value !== "object") throw new Error();
      specifications = Object.fromEntries(
        Object.entries(value).map(([key, item]) => [key, String(item)]),
      );
    } catch {
      return {
        success: false as const,
        state: { fieldErrors: { specifications: ["Введите корректный JSON-объект"] } },
      };
    }
  }

  return {
    success: true as const,
    data: {
      product: {
        ...data,
        specifications,
        publishedAt: data.status === "published" ? new Date() : null,
      },
    },
  };
}

function getImageFiles(formData: FormData) {
  return formData
    .getAll("images")
    .filter((entry): entry is File => typeof entry !== "string" && entry.size > 0);
}

function getOrderedImagePaths(
  formData: FormData,
  existingPaths: string[],
  uploadedPaths: string[],
) {
  const existingById = new Map(existingPaths.map((path) => [`existing:${path}`, path]));
  const newIds = formData
    .getAll("newImageIds")
    .filter((entry): entry is string => typeof entry === "string");
  const uploadedById = new Map(
    newIds.map((id, index) => [id, uploadedPaths[index]]).filter((entry): entry is [string, string] => Boolean(entry[1])),
  );

  let order: string[] = [];
  try {
    const parsed: unknown = JSON.parse(String(formData.get("imageOrder") ?? "[]"));
    if (Array.isArray(parsed)) order = parsed.filter((item): item is string => typeof item === "string");
  } catch {
    order = [];
  }

  const ordered = order
    .map((id) => existingById.get(id) ?? uploadedById.get(id))
    .filter((path): path is string => Boolean(path));
  const fallback = [...existingPaths, ...uploadedPaths];

  return [...ordered, ...fallback.filter((path) => !ordered.includes(path))];
}

function imageErrorState(error: unknown): ProductFormState {
  return {
    fieldErrors: {
      images: [
        error instanceof ProductImageError
          ? error.message
          : "Не удалось загрузить изображения",
      ],
    },
  };
}

export async function loginAction(
  _state: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Проверьте данные" };
  }

  const admin = await findOrProvisionAdmin(parsed.data.email, parsed.data.password);

  if (!admin || !admin.isActive || !verifyPassword(parsed.data.password, admin.passwordHash)) {
    return { error: "Неверный email или пароль" };
  }

  await db
    .update(adminUsers)
    .set({ lastLoginAt: new Date() })
    .where(eq(adminUsers.id, admin.id));
  await createAdminSession(admin.id);
  redirect("/admin");
}

export async function logoutAction() {
  await deleteAdminSession();
  redirect("/admin/login");
}

export async function createProductAction(
  _state: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();
  const result = parseProductForm(formData);
  if (!result.success) return result.state;

  const { product } = result.data;
  let uploadedPaths: string[] = [];

  try {
    uploadedPaths = await saveProductImages(getImageFiles(formData));
  } catch (error) {
    return imageErrorState(error);
  }
  const imagePaths = getOrderedImagePaths(formData, [], uploadedPaths);

  try {
    const createdItems = db.transaction((tx) => {
      const inserted = tx.insert(products).values(product).returning().all();
      const item = inserted[0];

      if (item && imagePaths.length) {
        tx.insert(productImages).values(
          imagePaths.map((filePath, index) => ({
            productId: item.id,
            filePath,
            sortOrder: index,
            isCover: index === 0,
          })),
        ).run();
      }

      return inserted;
    });
    const created = createdItems[0];

    if (!created) {
      await removeProductImageFiles(uploadedPaths);
      return { error: "Не удалось создать товар" };
    }
  } catch (error) {
    await removeProductImageFiles(uploadedPaths);
    if (error instanceof Error && error.message.includes("UNIQUE")) {
      return { error: "Товар с таким slug или артикулом уже существует" };
    }
    return { error: "Не удалось сохранить товар" };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProductAction(
  productId: string,
  _state: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();
  const result = parseProductForm(formData);
  if (!result.success) return result.state;

  const { product } = result.data;
  const currentImages = await db
    .select({ filePath: productImages.filePath })
    .from(productImages)
    .where(eq(productImages.productId, productId));
  const currentPaths = new Set(currentImages.map((image) => image.filePath));
  const keptPaths = formData
    .getAll("existingImagePaths")
    .filter((entry): entry is string => typeof entry === "string" && currentPaths.has(entry));
  const files = getImageFiles(formData);

  if (keptPaths.length + files.length > MAX_PRODUCT_IMAGES) {
    return {
      fieldErrors: {
        images: [`У товара может быть не больше ${MAX_PRODUCT_IMAGES} изображений`],
      },
    };
  }

  let uploadedPaths: string[] = [];

  try {
    uploadedPaths = await saveProductImages(files);
  } catch (error) {
    return imageErrorState(error);
  }

  const imagePaths = getOrderedImagePaths(formData, keptPaths, uploadedPaths);

  try {
    db.transaction((tx) => {
      tx.update(products).set(product).where(eq(products.id, productId)).run();
      tx.delete(productImages).where(eq(productImages.productId, productId)).run();

      if (imagePaths.length) {
        tx.insert(productImages).values(
          imagePaths.map((filePath, index) => ({
            productId,
            filePath,
            sortOrder: index,
            isCover: index === 0,
          })),
        ).run();
      }
    });
  } catch (error) {
    await removeProductImageFiles(uploadedPaths);
    if (error instanceof Error && error.message.includes("UNIQUE")) {
      return { error: "Товар с таким slug или артикулом уже существует" };
    }
    return { error: "Не удалось сохранить изменения" };
  }

  await removeProductImageFiles(
    currentImages
      .map((image) => image.filePath)
      .filter((filePath) => !keptPaths.includes(filePath)),
  );

  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${productId}`);
  redirect("/admin/products");
}

export async function deleteProductAction(productId: string) {
  await requireAdmin();
  const images = await db
    .select({ filePath: productImages.filePath })
    .from(productImages)
    .where(eq(productImages.productId, productId));
  await db.delete(products).where(eq(products.id, productId));
  await removeProductImageFiles(images.map((image) => image.filePath));
  revalidatePath("/admin");
  revalidatePath("/admin/products");
}

export async function toggleProductStatusAction(productId: string, nextStatus: "draft" | "published") {
  await requireAdmin();
  await db
    .update(products)
    .set({
      status: nextStatus,
      publishedAt: nextStatus === "published" ? new Date() : null,
    })
    .where(eq(products.id, productId));
  revalidatePath("/admin");
  revalidatePath("/admin/products");
}
