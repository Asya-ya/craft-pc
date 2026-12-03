import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Unbounded } from "next/font/google";
import { Boxes, MessageCircle } from "lucide-react";

import { PublicProductCard } from "@/components/public-product-card";
import { SiteHeader } from "@/components/site-header";
import { getPublicProducts } from "@/lib/public-products";

const unbounded = Unbounded({
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Каталог компьютеров — CraftPC",
  description: "Готовые игровые и рабочие компьютеры CraftPC с подробными характеристиками.",
};

function productCountLabel(count: number) {
  const mod100 = count % 100;
  const mod10 = count % 10;

  if (mod100 >= 11 && mod100 <= 14) return "сборок";
  if (mod10 === 1) return "сборка";
  if (mod10 >= 2 && mod10 <= 4) return "сборки";
  return "сборок";
}

export default async function CatalogPage() {
  const catalogProducts = await getPublicProducts();

  return (
    <main id="top" className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="site-grid pointer-events-none fixed inset-0 z-0 opacity-50" />
      <SiteHeader active="catalog" />

      <section className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-12 pt-40 sm:px-8 sm:pb-16 sm:pt-48 lg:px-12">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-white/[0.025] px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <div className="absolute -right-28 -top-32 size-96 rounded-full bg-primary/15 blur-[120px]" />
          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary">Каталог CraftPC</p>
              <h1 className={`${unbounded.className} mt-5 max-w-4xl text-[clamp(2.5rem,5vw,5.75rem)] font-bold leading-[1.03] tracking-[-0.06em]`}>
                Готовые компьютеры
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/50">
                Изучите конфигурации, сравните комплектующие и выберите сборку под свои задачи. Каждую систему можно обсудить с нами перед заказом.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-5 py-4">
              <Boxes className="size-5 text-primary" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-white/35">В каталоге</p>
                <p className="mt-1 font-semibold">{catalogProducts.length} {productCountLabel(catalogProducts.length)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12">
        {catalogProducts.length ? (
          <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {catalogProducts.map((product) => (
              <PublicProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-white/[0.09] bg-card px-6 py-20 text-center">
            <Boxes className="mx-auto size-12 text-primary/60" strokeWidth={1.4} />
            <h2 className="mt-5 text-2xl font-semibold">Каталог скоро пополнится</h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-7 text-white/45">
              Пока опубликованных сборок нет. Напишите нам — подберём конфигурацию индивидуально.
            </p>
            <Link
              href="/#selection"
              className="mt-7 inline-flex h-12 items-center justify-center bg-primary px-6 text-sm font-semibold uppercase tracking-[0.12em] text-[#12070d] transition-colors hover:bg-[#ff8fc9]"
            >
              Подобрать ПК
            </Link>
          </div>
        )}
      </section>

      <section className="relative z-10 px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] border border-primary/20 bg-[#130c12] px-6 py-12 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="absolute left-1/4 top-1/2 size-72 -translate-y-1/2 rounded-full bg-primary/15 blur-[110px]" />
          <div className="relative max-w-2xl">
            <div className="flex size-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
              <MessageCircle className="size-5" />
            </div>
            <h2 className="mt-6 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Нужна другая конфигурация?</h2>
            <p className="mt-3 text-base leading-7 text-white/45">Соберём компьютер под конкретные игры, программы, внешний вид и бюджет.</p>
          </div>
          <Link
            href="/#selection"
            className="relative mt-8 inline-flex h-14 shrink-0 items-center justify-center bg-primary px-7 text-sm font-semibold uppercase tracking-[0.12em] text-[#12070d] transition-colors hover:bg-[#ff8fc9] lg:mt-0"
          >
            Обсудить сборку
          </Link>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.07]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <div className="relative size-14">
              <Image src={`${basePath}/images/craftpc-mark.png`} alt="CraftPC" fill sizes="56px" className="object-contain" />
            </div>
            <p className="text-sm text-white/35">Компьютеры для игр, работы и творчества</p>
          </div>
          <Link href="/" className="text-sm font-medium uppercase tracking-[0.12em] text-white/50 transition-colors hover:text-primary">
            На главную
          </Link>
        </div>
      </footer>
    </main>
  );
}
