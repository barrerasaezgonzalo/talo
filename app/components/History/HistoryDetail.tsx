"use client";

import { useHistory } from "@/app/hooks/useHistory";
import { CheckCircle2, ChevronDown, ChevronUp, FileText } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export function HistoryDetail() {
  const { courseHistory, loadCourseHistory } = useHistory();
  const params = useParams<{ id: string }>();
  const [openSession, setOpenSession] = useState<string | null>(null);
  const course = courseHistory.find((c) => c.id === params.id);

  useEffect(() => {
    loadCourseHistory();
  }, [loadCourseHistory]);

  useEffect(() => {
    if (course?.title) {
      const timer = setTimeout(() => {
        document.title = course.title;
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [course]);

  if (!course) {
    return null;
  }
  const isCompleted = course.status === "completed";

  return (
    <>
      {" "}
      <h1 className="mb-4 mt-2 bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-7xl">
        Revive lo aprendido
      </h1>
      <p className="mb-8 text-base leading-7 text-neutral-300 md:text-lg">
        Este curso forma parte de tu historial. Puedes volver a revisar sus
        sesiones, repasar los conceptos principales y consultar el material
        cuando quieras.
      </p>
      <div className="rounded-lg border border-neutral-700 bg-neutral-800 p-6 shadow-xl md:p-8">
        <section className="mx-auto mt-4 w-full max-w-6xl">
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold text-white">
              {course.title}
            </h1>

            <div className="mt-3 flex items-center gap-3">
              <span
                className={`text-sm font-medium ${
                  isCompleted ? "text-emerald-400" : "text-orange-400"
                }`}
              >
                {isCompleted ? "Completado" : "Abandonado"}
              </span>

              <span className="text-sm text-neutral-500">
                {course.totalSessions} sesiones
              </span>
            </div>
          </div>

          <p className="mt-4 border-b border-neutral-700 pb-4 text-neutral-300">
            {course.description}
          </p>

          <h2 className="my-4 text-xl font-semibold text-white">Sesiones</h2>

          {course.sessions.map((session) => {
            const isOpen = openSession === session.id;

            return (
              <div
                key={session.id}
                className="mb-2 rounded-xl border border-neutral-700 bg-neutral-900/60 p-4"
              >
                <button
                  type="button"
                  onClick={() => setOpenSession(isOpen ? null : session.id)}
                  className="flex w-full cursor-pointer items-start gap-4 text-left"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-400/10 text-orange-400">
                    {session.position}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-base font-semibold text-white">
                        {session.title}
                      </p>

                      <span className="hidden md:flex shrink-0 items-center gap-1.5 text-sm text-emerald-400">
                        <CheckCircle2 size={16} />
                        Quiz {session.quizScore ?? 0}%
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-5 text-neutral-400">
                      {session.description}
                    </p>
                  </div>

                  {isOpen ? (
                    <ChevronUp
                      size={20}
                      className="shrink-0 text-neutral-400"
                    />
                  ) : (
                    <ChevronDown
                      size={20}
                      className="shrink-0 text-neutral-400"
                    />
                  )}
                </button>

                {isOpen && (
                  <div className="ml-0 md:ml-13 mt-5 rounded-xl border border-neutral-700 bg-neutral-900/50 p-5">
                    <div className="flex items-center gap-2 text-orange-400">
                      <FileText size={18} />

                      <span className="text-sm font-medium">
                        Contenido de la sesión
                      </span>
                    </div>

                    <div className="mt-4 whitespace-pre-line text-base leading-7 text-neutral-300">
                      {session.content ||
                        "Esta sesión no alcanzó a ser generada durante el curso."}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>
    </>
  );
}
