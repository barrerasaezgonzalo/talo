"use client";

import { CheckCircle2, CircleAlert, Info, X } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/app/hooks/useToast";

export function Toast() {
  const { toast, hideToast } = useToast();

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(() => {
      hideToast();
    }, 5000);

    return () => clearTimeout(timeout);
  }, [toast, hideToast]);

  if (!toast) return null;

  const icon =
    toast.type === "success" ? (
      <CheckCircle2 size={20} />
    ) : toast.type === "info" ? (
      <Info size={20} />
    ) : (
      <CircleAlert size={20} />
    );

  return (
    <div className="fixed right-5 top-2 z-50 w-full max-w-sm">
      <div className="flex items-start gap-3 rounded-xl border border-neutral-600 bg-neutral-950 px-4 py-3 shadow-2xl">
        {" "}
        <div className="mt-0.5 shrink-0 text-orange-400">{icon}</div>
        <p className="min-w-0 flex-1 text-sm leading-6 text-neutral-200">
          {toast.message}
        </p>
        <button
          type="button"
          onClick={hideToast}
          className="shrink-0 cursor-pointer text-neutral-500 transition hover:text-white"
          aria-label="Cerrar mensaje"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
