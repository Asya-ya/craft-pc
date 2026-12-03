import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { Archive, ArrowRight, Boxes, CircleDollarSign, Plus, Radio } from "lucide-react";

import { db } from "@/db";
import { products } from "@/db/schema";

const rubles = new Intl.NumberFormat("ru-RU");

export const metadata = { title: "Обзор — CraftPC Admin" };

export default async function AdminDashboardPage() {
  const [[total], [published], [drafts], recentProducts] = await Promise.all([
    db.select({ value: count() }).from(products),
    db.select({ value: count() }).from(products).where(eq(products.status, "published")),
    db.select({ value: count() }).from(products).where(eq(products.status, "draft")),
    db.select().from(products).orderBy(desc(products.updatedAt)).limit(5),
  ]);

  const cards = [
    { label: "Всего товаров", value: total?.value ?? 0, icon: Boxes, tint: "text-primary bg-primary/10" },
    { label: "Опубликовано", value: published?.value ?? 0, icon: Radio, tint: "text-emerald-300 bg-emerald-400/10" },
    { label: "Черновики", value: drafts?.value ?? 0, icon: Archive, tint: "text-amber-300 bg-amber-400/10" },
  ];

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">CraftPC Admin</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Обзор каталога</h1>
          <p className="mt-2 text-sm text-white/45">Товары, публикации и последние изменения.</p>
        </div>
        <Link className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-[#160a11] transition hover:bg-[#ff8fc9]" href="/admin/products/new">
          <Plus className="size-4" /> Добавить товар
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map(({ label, value, icon: Icon, tint }) => (
          <article className="rounded-2xl border border-white/10 bg-[#111114] p-5" key={label}>
            <div className={`flex size-10 items-center justify-center rounded-xl ${tint}`}><Icon className="size-5" /></div>
            <p className="mt-5 text-3xl font-semibold tracking-[-0.04em]">{value}</p>
            <p className="mt-1 text-sm text-white/40">{label}</p>
          </article>
        ))}
      </div>

      <section className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-6">
          <div>
            <h2 className="font-semibold">Недавние товары</h2>
            <p className="mt-1 text-xs text-white/35">Последние изменённые позиции</p>
          </div>
          <Link className="flex items-center gap-1.5 text-sm text-primary transition hover:text-[#ff9bd0]" href="/admin/products">
            Все товары <ArrowRight className="size-4" />
          </Link>
        </div>

        {recentProducts.length ? (
          <div className="divide-y divide-white/[0.07]">
            {recentProducts.map((product) => (
              <Link className="flex items-center justify-between gap-5 px-5 py-4 transition hover:bg-white/[0.025] sm:px-6" href={`/admin/products/${product.id}`} key={product.id}>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{product.title}</p>
                  <p className="mt-1 text-xs text-white/35">{product.sku || product.slug}</p>
                </div>
                <div className="flex shrink-0 items-center gap-5">
                  <span className="hidden items-center gap-1.5 text-sm text-white/55 sm:flex"><CircleDollarSign className="size-4" />{rubles.format(product.priceRub)} ₽</span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${product.status === "published" ? "bg-emerald-400/10 text-emerald-300" : "bg-white/[0.06] text-white/45"}`}>
                    {product.status === "published" ? "Опубликован" : product.status === "draft" ? "Черновик" : "Архив"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="px-6 py-14 text-center">
            <Boxes className="mx-auto size-10 text-white/35" />
            <p className="mt-3 text-sm text-white/40">Каталог пока пуст</p>
          </div>
        )}
      </section>
    </div>
  );
}
