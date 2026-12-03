"use client";

import { useActionState } from "react";
import { ArrowRight, LoaderCircle, LockKeyhole, Mail } from "lucide-react";

import { loginAction } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);

  return (
    <form action={action} className="mt-8 space-y-5">
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-white/70">Email</span>
        <span className="relative block">
          <Mail className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/35" />
          <input
            className="h-13 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-11 pr-4 text-white outline-none transition focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="admin@craftpc.ru"
            required
          />
        </span>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-white/70">Пароль</span>
        <span className="relative block">
          <LockKeyhole className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/35" />
          <input
            className="h-13 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-11 pr-4 text-white outline-none transition focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••••••"
            minLength={8}
            required
          />
        </span>
      </label>

      {state?.error ? (
        <p className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
          {state.error}
        </p>
      ) : null}

      <button
        className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 font-semibold text-[#160a11] transition hover:bg-[#ff8fc9] disabled:cursor-wait disabled:opacity-70"
        type="submit"
        disabled={pending}
      >
        {pending ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
        {pending ? "Проверяем…" : "Войти в админку"}
      </button>
    </form>
  );
}
