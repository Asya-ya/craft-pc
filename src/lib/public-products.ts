import "server-only";

import { and, asc, desc, eq } from "drizzle-orm";
import { connection } from "next/server";

import { db } from "@/db";
import { productImages, products, type Product } from "@/db/schema";

export type PublicProduct = Product & {
  coverPath: string | null;
};

type PublicProductsOptions = {
  featuredOnly?: boolean;
  limit?: number;
};

export async function getPublicProducts({
  featuredOnly = false,
  limit,
}: PublicProductsOptions = {}): Promise<PublicProduct[]> {
  await connection();

  const where = featuredOnly
    ? and(eq(products.status, "published"), eq(products.isFeatured, true))
    : eq(products.status, "published");

  const productQuery = db
    .select()
    .from(products)
    .where(where)
    .orderBy(asc(products.sortOrder), desc(products.publishedAt), desc(products.updatedAt));

  const [publishedProducts, covers] = await Promise.all([
    limit ? productQuery.limit(limit) : productQuery,
    db
      .select({ productId: productImages.productId, filePath: productImages.filePath })
      .from(productImages)
      .where(eq(productImages.isCover, true)),
  ]);

  const coverByProduct = new Map(
    covers.map((image) => [image.productId, image.filePath]),
  );

  return publishedProducts.map((product) => ({
    ...product,
    coverPath: coverByProduct.get(product.id) ?? null,
  }));
}
