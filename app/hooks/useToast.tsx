"use client";

import { useContext } from "react";
import { ToastContext } from "@/app/providers/ToastProvider";

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast debe usarse dentro de ToastProvider");
  }

  return context;
}
