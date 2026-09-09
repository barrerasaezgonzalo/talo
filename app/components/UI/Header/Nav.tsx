"use client";
import { useNav } from "@/app/hooks/useNav";
import { useRouter } from "next/navigation";

export function Nav() {
  const router = useRouter();
  const { isHome, isCourse, isHistory } = useNav();

  return (
    <>
      <button
        onClick={() => router.push("/")}
        type="button"
        className={`outline-none cursor-pointer text-sm transition hover:text-neutral-300 ${isHome ? "text-neutral-300" : "text-neutral-400"}`}
      >
        inicio
      </button>

      <button
        onClick={() => router.push("/course")}
        type="button"
        className={`outline-none cursor-pointer text-sm transition hover:text-neutral-300 ${isCourse ? "text-neutral-300" : "text-neutral-400"}`}
      >
        curso activo
      </button>

      <button
        onClick={() => router.push("/history")}
        type="button"
        className={`outline-none cursor-pointer text-sm transition hover:text-neutral-300 ${isHistory ? "text-neutral-300" : "text-neutral-400"}`}
      >
        historial
      </button>
    </>
  );
}
