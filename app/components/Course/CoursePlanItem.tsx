"use client";

import { useCourse } from "@/app/hooks/useCourse";
import { CoursePlanItemProps } from "@/app/types";
import { Brain, MonitorStop } from "lucide-react";

export function CoursePlanItem({ session }: CoursePlanItemProps) {
  const isCompleted = session.status === "completed";
  const isActive = session.status === "active";
  const canEnter = isActive || isCompleted;
  const sessionLabel = isCompleted ? "Sesión completa" : "Abrir sesión";
  const { handleOpenSession, loadingSessionId } = useCourse();
  const isLoading = loadingSessionId === session.id;

  return (
    <div className="border border-neutral-700 p-4 rounded-xl bg-neutral-900/60">
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-400/10 text-orange-400">
          {session.position}
        </div>

        <p className="pl-2 text-base font-semibold text-white">
          {session.title}
        </p>
      </div>

      <p className="mt-4 text-sm leading-5 text-neutral-400">
        <span className="text-neutral-200">Objetivo: </span>
        {session.objective}
      </p>

      <p className="mt-1 text-sm leading-5 text-neutral-400">
        {session.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        {session.quizScore > 0 && (
          <p
            className={`flex items-center gap-2 ${
              session.quizScore >= 80 ? "text-orange-400" : "text-neutral-400"
            }`}
          >
            <Brain size={18} />
            Quiz: {session.quizScore}%
          </p>
        )}

        <button
          type="button"
          disabled={!canEnter || isLoading}
          onClick={() => handleOpenSession(session.id)}
          className={`flex items-center gap-2 ${
            canEnter
              ? "cursor-pointer text-orange-400"
              : "cursor-not-allowed text-neutral-500"
          }`}
        >
          <MonitorStop size={18} />

          {isLoading ? "Cargando sesión..." : sessionLabel}
        </button>
      </div>
    </div>
  );
}
