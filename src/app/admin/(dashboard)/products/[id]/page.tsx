import { asc, eq } from "drizzle-orm";
import { notFound } from "next/navigation";

import { ProductForm } from "@/components/admin/product-form";
import { db } from "@/db";
import { productImages, products } from "@/db/schema";

export const metadata = { title: "Редактирование товара — CraftPC Admin" };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [[product], images] = await Promise.all([
    db.select().from(products).where(eq(products.id, id)).limit(1),
    db.select().from(productImages).where(eq(productImages.productId, id)).orderBy(asc(productImages.sortOrder)),
  ]);

  if (!product) notFound();

  return <ProductForm product={{ ...product, imagePaths: images.map((image) => image.filePath) }} />;
}
