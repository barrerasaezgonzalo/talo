import { useEffect } from "react";
import { Brain, Clock } from "lucide-react";
import { useParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatMinutes } from "@/app/utils";
import { useQuiz } from "@/app/hooks/useQuiz";

export function CourseSession() {
  const { course, loadingQuiz, handleStartQuiz, activeCourse, router } =
    useQuiz();
  const params = useParams<{ id: string }>();
  const session = course?.sessions.find((session) => session.id === params.id);

  useEffect(() => {
    if (session?.title) {
      const timer = setTimeout(() => {
        document.title = session.title;
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [params, session]);

  useEffect(() => {
    if (!activeCourse) {
      router.replace("/");
    }
  }, [activeCourse, router]);

  if (!activeCourse || !session) {
    return null;
  }
  const quizScore = Number(session.quizScore) || 0;
  const quizLabel = `${quizScore > 0 ? "Repetir" : "Realizar"} quiz (${quizScore}%)`;
  const markdownContent = session.content
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, "\t");

  return (
    <>
      <h1 className="mb-4 mt-2 bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-7xl">
        {course?.title}
      </h1>
      <div className="mt-4 rounded-lg border border-neutral-700 bg-neutral-800 p-6 shadow-xl md:p-8">
        <div className="flex items-center gap-2 mt-4">
          <p className="flex items-center gap-2 text-sm">
            <Clock className="hidden md:flex h-5 w-5 text-orange-400" />
            {formatMinutes(session.estimatedMinutes)} aprox.
          </p>

          <div className="ml-auto ">
            <button
              type="button"
              disabled={loadingQuiz}
              onClick={() => session && handleStartQuiz(session.id)}
              className="flex items-center gap-2 cursor-pointer text-sm font-medium text-neutral-400 transition hover:text-orange-400"
            >
              {" "}
              <Brain className="hidden md:flex h-5 w-5 text-orange-400" />
              {loadingQuiz ? "Generando quiz..." : quizLabel}
            </button>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center gap-2 -ml-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-400/10 text-orange-400">
              {session.position}
            </div>
            <p className="text-base font-semibold text-white pl-2">
              {session.title}
            </p>
          </div>

          <div className="mt-8">
            <p className="text-white text-xl font-semibold">Descripción</p>

            <p className="mt-2 text-sm leading-6 text-neutral-300">
              {session.description}
            </p>
          </div>

          <div className="mt-4">
            <p className="text-white text-xl font-semibold">Objetivo</p>

            <p className="mt-2 text-sm leading-6 text-neutral-300">
              {session.objective}
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-neutral-700 bg-neutral-900/60 px-4">
            <div className="text-base leading-8 text-neutral-300">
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

                  li: ({ children }) => <li className="pl-1">{children}</li>,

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
                  hr: () => <hr className="my-6 border-neutral-800" />,
                }}
              >
                {markdownContent}
              </ReactMarkdown>
            </div>
          </div>
        </div>
        <div className="flex mt-4">
          <button
            type="button"
            disabled={loadingQuiz}
            onClick={() => session && handleStartQuiz(session.id)}
            className="flex ml-auto items-center gap-2 cursor-pointer text-sm font-medium text-neutral-400 transition hover:text-orange-400"
          >
            {" "}
            <Brain className="hidden md:flex h-5 w-5 text-orange-400" />
            {loadingQuiz ? "Generando quiz..." : quizLabel}
          </button>
        </div>
      </div>
    </>
  );
}
