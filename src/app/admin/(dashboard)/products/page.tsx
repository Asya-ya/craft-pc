import Image from "next/image";
import Link from "next/link";
import { asc, desc, eq } from "drizzle-orm";
import { ArchiveRestore, Boxes, Eye, EyeOff, ImageIcon, Pencil, Plus, Search } from "lucide-react";

import { deleteProductAction, toggleProductStatusAction } from "@/app/admin/actions";
import { AdminSelect } from "@/components/admin/admin-select";
import { DeleteProductButton } from "@/components/admin/delete-product-button";
import { db } from "@/db";
import { productImages, products } from "@/db/schema";

const rubles = new Intl.NumberFormat("ru-RU");

export const metadata = { title: "Товары — CraftPC Admin" };

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const params = await searchParams;
  const query = params.q?.trim().toLowerCase() ?? "";
  const status = params.status ?? "all";
  const [allProducts, coverImages] = await Promise.all([
    db.select().from(products).orderBy(asc(products.sortOrder), desc(products.updatedAt)),
    db
      .select({ productId: productImages.productId, filePath: productImages.filePath })
      .from(productImages)
      .where(eq(productImages.isCover, true)),
  ]);
  const coverByProduct = new Map(coverImages.map((image) => [image.productId, image.filePath]));
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const filteredProducts = allProducts.filter((product) => {
    const matchesQuery = !query || [product.title, product.shortDescription, product.slug, product.sku, product.series]
      .some((value) => value?.toLowerCase().includes(query));
    const matchesStatus = status === "all" || product.status === status;
    return matchesQuery && matchesStatus;
  });

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Каталог</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Товары</h1>
          <p className="mt-2 text-sm text-white/45">Управляйте сборками, ценами и видимостью.</p>
        </div>
        <Link className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-[#160a11] transition hover:bg-[#ff8fc9]" href="/admin/products/new">
          <Plus className="size-4" /> Добавить товар
        </Link>
      </div>

      <form className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-[#111114] p-4 sm:grid-cols-[1fr_190px_auto]" action="/admin/products">
        <label className="relative">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/30" />
          <input className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.035] pl-11 pr-4 text-sm outline-none transition placeholder:text-white/25 focus:border-primary/50" name="q" defaultValue={params.q} placeholder="Название, описание, артикул или slug" />
        </label>
        <AdminSelect density="compact" name="status" defaultValue={status}>
          <option value="all">Все статусы</option>
          <option value="published">Опубликованные</option>
          <option value="draft">Черновики</option>
          <option value="archived">Архив</option>
        </AdminSelect>
        <button className="h-11 rounded-xl border border-white/10 px-5 text-sm font-medium text-white/65 transition hover:bg-white/[0.05] hover:text-white" type="submit">Найти</button>
      </form>

      <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
        {filteredProducts.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
              <thead className="border-b border-white/10 text-[11px] uppercase tracking-[0.14em] text-white/35">
                <tr>
                  <th className="px-5 py-4 font-medium">Товар</th>
                  <th className="px-5 py-4 font-medium">Статус</th>
                  <th className="px-5 py-4 font-medium">Наличие</th>
                  <th className="px-5 py-4 text-right font-medium">Цена</th>
                  <th className="px-5 py-4 text-right font-medium">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {filteredProducts.map((product) => {
                  const publish = product.status !== "published";
                  const coverPath = coverByProduct.get(product.id);
                  return (
                    <tr className="transition hover:bg-white/[0.02]" key={product.id}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.035]">
                            {coverPath ? (
                              <Image
                                src={`${basePath}${coverPath}`}
                                alt={`Обложка ${product.title}`}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            ) : (
                              <ImageIcon className="size-5 text-white/20" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <Link className="block truncate font-medium transition hover:text-primary" href={`/admin/products/${product.id}`}>{product.title}</Link>
                            <p className="mt-1 max-w-sm truncate text-xs text-white/35">
                              {product.shortDescription || "Без краткого описания"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${product.status === "published" ? "bg-emerald-400/10 text-emerald-300" : product.status === "draft" ? "bg-amber-400/10 text-amber-200" : "bg-white/[0.06] text-white/45"}`}>
                          {product.status === "published" ? "Опубликован" : product.status === "draft" ? "Черновик" : "Архив"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-white/55">
                        {product.availability === "in_stock" ? "В наличии" : product.availability === "to_order" ? "Под заказ" : "Нет в наличии"}
                      </td>
                      <td className="px-5 py-4 text-right text-sm font-medium">{rubles.format(product.priceRub)} ₽</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <form action={toggleProductStatusAction.bind(null, product.id, publish ? "published" : "draft")}>
                            <button className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 text-white/45 transition hover:bg-white/[0.05] hover:text-white" type="submit" title={publish ? "Опубликовать" : "Снять с публикации"}>
                              {product.status === "archived" ? <ArchiveRestore className="size-4" /> : publish ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                            </button>
                          </form>
                          <Link className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 text-white/45 transition hover:bg-white/[0.05] hover:text-white" href={`/admin/products/${product.id}`} aria-label="Редактировать товар"><Pencil className="size-4" /></Link>
                          <DeleteProductButton action={deleteProductAction.bind(null, product.id)} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <Boxes className="mx-auto size-10 text-white/35" />
            <p className="mt-4 font-medium">Товары не найдены</p>
            <p className="mt-1 text-sm text-white/35">Измените фильтры или добавьте новый товар.</p>
          </div>
        )}
      </div>
    </div>
  );
}
