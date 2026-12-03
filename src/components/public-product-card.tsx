import Image from "next/image";
import Link from "next/link";
import { ImageIcon, ShieldCheck } from "lucide-react";

import {
  ProductSpecIcon,
  type ProductSpecIconName,
} from "@/components/product-spec-icon";
import type { PublicProduct } from "@/lib/public-products";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const rubles = new Intl.NumberFormat("ru-RU");

const availabilityLabels = {
  in_stock: "В наличии",
  to_order: "Под заказ",
  sold_out: "Нет в наличии",
} as const;

type ProductSpec = {
  icon: ProductSpecIconName;
  label: string;
  value: string | null;
  fullValue: string | null;
};

function getProductSpecs(product: PublicProduct): ProductSpec[] {
  const specs: ProductSpec[] = [
    { icon: "cpu", label: "Процессор", value: product.cpuShort || product.cpu, fullValue: product.cpu },
    { icon: "gpu", label: "Видеокарта", value: product.gpuShort || product.gpu, fullValue: product.gpu },
    { icon: "motherboard", label: "Материнская плата", value: product.motherboardShort || product.motherboard, fullValue: product.motherboard },
    { icon: "memory", label: "Оперативная память", value: product.memoryShort || product.memory, fullValue: product.memory },
    { icon: "storage", label: "Накопитель", value: product.storageShort || product.storage, fullValue: product.storage },
    { icon: "case", label: "Корпус", value: product.caseNameShort || product.caseName, fullValue: product.caseName },
    { icon: "power", label: "Блок питания", value: product.powerSupplyShort || product.powerSupply, fullValue: product.powerSupply },
    { icon: "cooling", label: "Охлаждение", value: product.coolingShort || product.cooling, fullValue: product.cooling },
  ];

  return specs.filter((spec) => Boolean(spec.value));
}

export function PublicProductCard({ product }: { product: PublicProduct }) {
  const specs = getProductSpecs(product);
  const actionHref = product.avitoUrl || "/#selection";
  const external = Boolean(product.avitoUrl);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-card transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_24px_70px_rgba(240,111,178,0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0d0d10]">
        {product.coverPath ? (
          <Image
            src={`${basePath}${product.coverPath}`}
            alt={`Компьютер ${product.title}`}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="transform-gpu object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(240,111,178,0.12),transparent_58%)]">
            <ImageIcon className="size-12 text-white/20" strokeWidth={1.4} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-black/10" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
          {product.badgeLabel ? (
            <span className="rounded-full border border-white/15 bg-black/65 px-3 py-2 text-xs font-medium uppercase tracking-[0.13em] text-white/85 backdrop-blur-md">
              {product.badgeLabel}
            </span>
          ) : <span />}
          <span className={`rounded-full border px-3 py-2 text-xs font-medium backdrop-blur-md ${product.availability === "in_stock" ? "border-emerald-300/20 bg-emerald-950/70 text-emerald-300" : product.availability === "sold_out" ? "border-red-300/20 bg-red-950/70 text-red-200" : "border-white/15 bg-black/65 text-white/70"}`}>
            {availabilityLabels[product.availability]}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div>
          {product.series ? (
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{product.series}</p>
          ) : null}
          <h3 className="mt-2 text-2xl font-semibold uppercase tracking-[0.06em]">{product.title}</h3>
          {product.shortDescription ? (
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/45">{product.shortDescription}</p>
          ) : null}
        </div>

        {specs.length ? (
          <dl className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4 border-y border-white/[0.08] py-5">
            {specs.map((spec) => (
              <div className="flex min-w-0 items-start gap-2.5" key={spec.label} title={spec.fullValue || spec.value || undefined}>
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/[0.08] text-primary">
                  <ProductSpecIcon name={spec.icon} className="size-5" />
                </div>
                <div className="min-w-0">
                  <dt className="text-[11px] leading-4 uppercase tracking-[0.08em] text-white/30">{spec.label}</dt>
                  <dd className="mt-0.5 break-words text-sm font-medium leading-5 text-white/80">{spec.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-auto pt-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              {product.oldPriceRub && product.oldPriceRub > product.priceRub ? (
                <p className="text-sm text-white/30 line-through">{rubles.format(product.oldPriceRub)} ₽</p>
              ) : null}
              <p className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
                {product.priceRub > 0 ? `${rubles.format(product.priceRub)} ₽` : "Цена по запросу"}
              </p>
            </div>
            {product.warrantyMonths > 0 ? (
              <div className="flex shrink-0 items-center gap-1.5 text-xs text-white/45">
                <ShieldCheck className="size-4 text-primary" />
                {product.warrantyMonths} мес.
              </div>
            ) : null}
          </div>

          <Link
            href={actionHref}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="mt-6 inline-flex h-12 w-full items-center justify-center border border-white/12 bg-white/[0.05] text-sm font-semibold uppercase tracking-[0.12em] transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            {product.avitoUrl ? "Смотреть объявление" : "Узнать стоимость"}
          </Link>
        </div>
      </div>
    </article>
  );
}
