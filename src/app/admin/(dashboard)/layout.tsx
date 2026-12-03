import Image from "next/image";
import Link from "next/link";
import { Boxes, ExternalLink, LayoutDashboard, LogOut } from "lucide-react";

import { logoutAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <div className="min-h-screen bg-[#09090b] text-white lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-white/10 bg-[#0d0d10] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-r">
        <div className="flex h-20 items-center justify-between px-5 lg:h-auto lg:px-6 lg:py-7">
          <div className="relative w-fit">
            <Image
              src={`${basePath}/images/craftpc-logo.png`}
              alt="CraftPC"
              width={180}
              height={138}
              priority
              className="h-auto w-28 lg:w-36"
            />
            <span className="absolute left-[calc(100%+0.75rem)] top-[20%] -translate-y-1/2 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              Admin
            </span>
          </div>
        </div>

        <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:flex-col lg:px-3 lg:pb-0">
          <Link className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/65 transition hover:bg-white/[0.05] hover:text-white" href="/admin">
            <LayoutDashboard className="size-4" /> Обзор
          </Link>
          <Link className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/65 transition hover:bg-white/[0.05] hover:text-white" href="/admin/products">
            <Boxes className="size-4" /> Товары
          </Link>
          <Link className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/65 transition hover:bg-white/[0.05] hover:text-white" href="/" target="_blank">
            <ExternalLink className="size-4" /> Открыть сайт
          </Link>
        </nav>

        <div className="hidden border-t border-white/10 p-4 lg:mt-auto lg:block">
          <div className="mb-3 px-2">
            <p className="truncate text-sm font-medium">{admin.name ?? "Администратор"}</p>
            <p className="truncate text-xs text-white/40">{admin.email}</p>
          </div>
          <form action={logoutAction}>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white" type="submit">
              <LogOut className="size-4" /> Выйти
            </button>
          </form>
        </div>
      </aside>

      <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10 xl:px-14">{children}</main>
    </div>
  );
}
