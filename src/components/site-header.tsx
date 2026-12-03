import Image from "next/image";
import Link from "next/link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function SiteHeader({ active }: { active?: "catalog" }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#09090b]/65 shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl backdrop-saturate-150">
      <div className="relative mx-auto flex h-20 w-full max-w-[1400px] items-center justify-end px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label="CraftPC — на главную"
          className="absolute left-5 top-2 h-24 w-40 sm:left-8 sm:h-28 sm:w-56 lg:left-12"
        >
          <Image
            src={`${basePath}/images/craftpc-logo.png`}
            alt="CraftPC"
            fill
            priority
            sizes="(max-width: 640px) 160px, 224px"
            className="object-contain object-top drop-shadow-[0_14px_18px_rgba(0,0,0,0.4)]"
          />
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-medium uppercase tracking-[0.14em] text-white/60 lg:flex">
          <Link
            className={`transition-colors hover:text-white ${active === "catalog" ? "text-primary" : ""}`}
            href="/catalog"
          >
            Каталог
          </Link>
          <Link className="transition-colors hover:text-white" href="/#advantages">Почему мы</Link>
          <Link className="transition-colors hover:text-white" href="/#delivery">Доставка</Link>
          <Link className="transition-colors hover:text-white" href="/#selection">Подбор ПК</Link>
        </nav>

        <Link
          href="/#selection"
          className="border border-primary/40 bg-primary/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:bg-primary hover:text-black sm:px-5"
        >
          Подобрать ПК
        </Link>
      </div>
    </header>
  );
}
