"use client";

import { BookOpen, CheckCircle2, CircleOff, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { HistoryItemProps } from "@/app/types";
import { useHistory } from "@/app/hooks/useHistory";

export function HistoryItem({
  course,
  courseToDelete,
  setCourseToDelete,
}: HistoryItemProps) {
  const router = useRouter();
  const isCompleted = course.status === "completed";
  const { handleDeleteCourse, getCourseProgress } = useHistory();
  const progress = getCourseProgress(course);

  return (
    <div
      onClick={() => router.push(`/history/${course.id}`)}
      className="cursor-pointer rounded-xl border border-neutral-700 bg-neutral-900/60 p-4"
    >
      <div className="flex items-center flex-col md:flex-row gap-2">
        <div
          className={`hidden md:flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
            isCompleted
              ? "bg-emerald-400/10 text-emerald-400"
              : "bg-orange-400/10 text-orange-400"
          }`}
        >
          {isCompleted ? <CheckCircle2 size={22} /> : <CircleOff size={22} />}
        </div>

        <p className="pl-0 mr-auto  md:pl-2 text-base font-semibold text-white">
          {course.title}
        </p>

        <span
          className={`mr-auto md:mr-0 md:ml-auto text-sm font-medium ${
            isCompleted ? "text-emerald-400" : "text-orange-400"
          }`}
        >
          {isCompleted ? "Completado" : "Abandonado"}
        </span>
      </div>

      <div className="flex items-start flex-col md:flex-row">
        <div className="min-w-0 flex-1">
          <p className="mt-2 text-sm leading-6 text-neutral-400">
            {course.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-neutral-400">
            <span className="flex items-center gap-2">
              <BookOpen className="hidden md:flex h-5 w-5 text-orange-400" />
              {course.totalSessions} sesiones
            </span>

            <span>
              Progreso:{" "}
              <span
                className={
                  progress >= 50 ? "text-emerald-400" : "text-orange-400"
                }
              >
                {progress}%
              </span>
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 mt-2 -ml-2">
          {courseToDelete === course.id ? (
            <div
              onClick={(event) => event.stopPropagation()}
              className="flex items-center gap-3"
            >
              <span className="text-sm text-neutral-300">¿Eliminar?</span>

              <button
                type="button"
                onClick={() => setCourseToDelete(null)}
                className="cursor-pointer text-sm font-medium text-neutral-400 transition hover:text-white"
              >
                No
              </button>

              <button
                type="button"
                onClick={async () => {
                  await handleDeleteCourse(course.id);
                  setCourseToDelete(null);
                }}
                className="cursor-pointer text-sm font-medium text-orange-400 transition hover:text-orange-300"
              >
                Sí
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setCourseToDelete(course.id);
              }}
              title="Eliminar curso"
              aria-label="Eliminar curso"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-400 transition hover:bg-orange-400/10 hover:text-orange-400"
            >
              <Trash2 size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
