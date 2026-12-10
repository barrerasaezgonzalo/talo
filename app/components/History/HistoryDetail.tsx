"use client";

import { useHistory } from "@/app/hooks/useHistory";
import { CheckCircle2, ChevronDown, ChevronUp, FileText } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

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
      <h1 className="mb-4 mt-2 bg-linear-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-7xl">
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

            const markdownContent = (session.content || "")
              .replace(/\\n/g, "\n")
              .replace(/\\t/g, "\t");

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

                      <span className="hidden shrink-0 items-center gap-1.5 text-sm text-emerald-400 md:flex">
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
                  <div className="ml-0 mt-5 rounded-xl border border-neutral-700 bg-neutral-900/50 p-5 md:ml-13">
                    <div className="flex items-center gap-2 text-orange-400">
                      <FileText size={18} />

                      <span className="text-sm font-medium">
                        Contenido de la sesión
                      </span>
                    </div>

                    <div className="mt-4 text-base leading-8 text-neutral-300">
                      {session.content ? (
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            h1: ({ children }) => (
                              <h2 className="mb-3 mt-7 text-xl font-semibold text-orange-400">
                                {children}
                              </h2>
                            ),

                            h2: ({ children }) => (
                              <h2 className="mb-3 mt-7 text-lg font-semibold text-orange-400">
                                {children}
                              </h2>
                            ),

                            h3: ({ children }) => (
                              <h3 className="mb-2 mt-6 text-base font-semibold text-neutral-200">
                                {children}
                              </h3>
                            ),

                            h4: ({ children }) => (
                              <h4 className="mb-2 mt-5 text-base font-medium text-neutral-300">
                                {children}
                              </h4>
                            ),

                            p: ({ children }) => (
                              <p className="mb-4 text-base leading-7 text-neutral-400">
                                {children}
                              </p>
                            ),

                            ul: ({ children }) => (
                              <ul className="mb-4 ml-5 list-disc space-y-2 text-base leading-7 text-neutral-400 marker:text-orange-400">
                                {children}
                              </ul>
                            ),

                            ol: ({ children }) => (
                              <ol className="mb-4 ml-5 list-decimal space-y-2 text-base leading-7 text-neutral-400 marker:text-neutral-400">
                                {children}
                              </ol>
                            ),

                            li: ({ children }) => (
                              <li className="pl-1">{children}</li>
                            ),

                            strong: ({ children }) => (
                              <strong className="font-semibold text-neutral-300">
                                {children}
                              </strong>
                            ),

                            em: ({ children }) => (
                              <em className="text-neutral-300">{children}</em>
                            ),

                            blockquote: ({ children }) => (
                              <blockquote className="my-5 border-l-2 border-orange-500 pl-4 text-neutral-400">
                                {children}
                              </blockquote>
                            ),

                            code: ({ children }) => (
                              <code className="rounded bg-neutral-800 px-1.5 py-0.5 text-sm text-orange-300">
                                {children}
                              </code>
                            ),

                            pre: ({ children }) => (
                              <pre className="custom-scroll mb-5 overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-sm leading-6 text-neutral-300">
                                {children}
                              </pre>
                            ),

                            table: ({ children }) => (
                              <div className="my-6 overflow-x-auto">
                                <table className="w-full border-collapse text-left">
                                  {children}
                                </table>
                              </div>
                            ),

                            th: ({ children }) => (
                              <th className="border border-neutral-700 bg-neutral-800 px-4 py-3 font-semibold text-white">
                                {children}
                              </th>
                            ),

                            td: ({ children }) => (
                              <td className="border border-neutral-700 px-4 py-3 text-neutral-300">
                                {children}
                              </td>
                            ),

                            hr: () => (
                              <hr className="my-6 border-neutral-800" />
                            ),
                          }}
                        >
                          {markdownContent}
                        </ReactMarkdown>
                      ) : (
                        <p className="text-sm text-neutral-400">
                          Esta sesión no alcanzó a ser generada durante el
                          curso.
                        </p>
                      )}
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
