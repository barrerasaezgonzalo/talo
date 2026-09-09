"use client";

import { HistoryEmptyProps } from "@/app/types";
import { ArrowRight, History } from "lucide-react";
import { useRouter } from "next/navigation";

export function HistoryEmpty({ hasActiveCourse }: HistoryEmptyProps) {
  const router = useRouter();
  const buttonLabel = hasActiveCourse
    ? "Volver al curso activo"
    : "Crear mi primer curso";

  return (
    <>
      <h1 className="mb-8 mt-2 bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-7xl">
        Tu historial comienza aquí
      </h1>
      <div className="flex flex-col rounded-lg border border-neutral-700 bg-neutral-800 p-6 shadow-xl md:p-8">
        <p className="mb-4 mt-8 text-center text-base">
          Empieza con un tema que te interese y deja que Talo te acompañe paso a
          paso.
        </p>

        <div className="mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
          <History size={30} />
        </div>

        <p className="mb-4 mt-8 text-center text-base">
          Tus cursos completados y cancelados aparecerán aquí para que puedas
          volver a revisarlos cuando quieras.
        </p>

        <p className="text-center text-base">
          Cada curso terminado suma una nueva pieza a todo lo que ya sabes.
        </p>

        <button
          type="button"
          onClick={() => router.push(hasActiveCourse ? "/course" : "/")}
          className="mt-8 flex h-13 w-full cursor-pointer items-center rounded bg-orange-400 px-5 text-base text-neutral-950 transition hover:bg-orange-500"
        >
          <span className="mx-auto">{buttonLabel}</span>

          <ArrowRight size={20} />
        </button>
      </div>
    </>
  );
}
