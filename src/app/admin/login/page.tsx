import Image from "next/image";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import { LoginForm } from "@/components/admin/login-form";
import { getCurrentAdmin } from "@/lib/admin-auth";

export const metadata = { title: "Вход в админку — CraftPC" };

export default async function AdminLoginPage() {
  if (await getCurrentAdmin()) redirect("/admin");

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-5 py-12 text-white">
      <div className="site-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />

      <section className="relative z-10 w-full max-w-md rounded-[2rem] border border-white/10 bg-[#111114]/90 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-9">
        <Image
          src={`${basePath}/images/craftpc-logo.png`}
          alt="CraftPC"
          width={220}
          height={90}
          priority
          className="mx-auto h-auto w-44"
        />
        <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-primary">
          <ShieldCheck className="size-4" /> Защищённая зона
        </div>
        <h1 className="mt-5 text-center text-3xl font-semibold tracking-[-0.04em]">Административная панель</h1>
        <LoginForm />
      </section>
    </main>
  );
}
