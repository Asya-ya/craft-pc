"use client";

import { Trash2 } from "lucide-react";

export function DeleteProductButton({ action }: { action: () => Promise<void> }) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm("Удалить товар? Это действие нельзя отменить.")) {
          event.preventDefault();
        }
      }}
    >
      <button
        className="inline-flex size-9 items-center justify-center rounded-lg border border-red-400/15 text-red-300/70 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-200"
        type="submit"
        aria-label="Удалить товар"
      >
        <Trash2 className="size-4" />
      </button>
    </form>
  );
}
