"use client";

import { CheckCircle2, CircleAlert } from "lucide-react";
import { clsx } from "clsx";

export type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

export function Toast({ toast }: { toast: ToastState }) {
  if (!toast) return null;

  const Icon = toast.type === "success" ? CheckCircle2 : CircleAlert;

  return (
    <div
      className={clsx(
        "fixed bottom-5 left-1/2 z-[70] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border bg-white px-4 py-3 text-sm font-semibold shadow-premium",
        toast.type === "success" ? "border-sage/25 text-clay" : "border-linen/80 text-sage"
      )}
    >
      <Icon className="h-5 w-5" />
      {toast.message}
    </div>
  );
}
