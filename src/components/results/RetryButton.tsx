"use client";

import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function RetryButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      onClick={() => startTransition(() => router.refresh())}
      disabled={isPending}
      className="mt-5 inline-flex h-10 items-center gap-2 border border-white/15 px-4 text-[10px] font-black uppercase tracking-[0.1em] transition hover:border-[var(--green)]/50 hover:text-[var(--green)] disabled:opacity-50"
    >
      <RefreshCw size={13} className={isPending ? "animate-spin" : ""} />
      {isPending ? "Retrying" : "Try again"}
    </button>
  );
}
