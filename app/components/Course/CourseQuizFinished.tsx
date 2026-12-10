import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { CourseQuizFinishedProps } from "@/app/types";
import { useQuiz } from "@/app/hooks/useQuiz";
import { useEffect } from "react";

export function CourseQuizFinished({
  session,
  questions,
  answers,
  correctAnswers,
  incorrectAnswers,
  score,
  passed,
  loading,
  handleRetry,
  handleBackToSession,
  handleContinueCourse,
}: CourseQuizFinishedProps) {
  const { course, router } = useQuiz();
  useEffect(() => {
    if (!course) {
      router.replace("/");
    }
  }, [course, router]);

  if (!course) {
    return null;
  }

  const isLastSession = course && session.position >= course.totalSessions;
  const courseCompleted = course.status === "completed";

  return (
    <section className="mx-auto w-full max-w-6xl">
      <div className="rounded-2xl border border-neutral-700 bg-neutral-800 p-6 shadow-xl md:p-8">
        <h1 className="mt-3 mb-6 text-3xl font-semibold text-white text-left">
          {course.title}
        </h1>
        <div className="grid gap-8 md:grid-cols-[180px_1fr]">
          <div className="flex items-center justify-center">
            <div
              className={`flex h-40 w-40 items-center justify-center rounded-full border-8 ${
                passed ? "border-emerald-400" : "border-orange-400"
              }`}
            >
              <span
                className={`text-4xl font-semibold ${
                  passed ? "text-emerald-400" : "text-orange-400"
                }`}
              >
                {score}%
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <button
              type="button"
              onClick={handleBackToSession}
              className="mb-4 flex cursor-pointer items-center gap-3 text-left"
            >
              <ArrowLeft
                size={22}
                className="shrink-0 text-orange-400 hidden md:flex"
              />

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-400/10 font-semibold text-orange-400">
                {session.position}
              </div>

              <p className="text-base font-semibold text-white">
                {session.title}
              </p>
            </button>

            <p className="text-3xl font-semibold text-white">
              {passed
                ? "¡Muy bien!"
                : score >= 60
                  ? "Estuviste cerca"
                  : score >= 40
                    ? "Buen intento"
                    : "Vamos de nuevo"}
            </p>

            <p className="mt-3 text-base leading-7 text-neutral-300">
              Respondiste correctamente {correctAnswers} de {questions.length}{" "}
              preguntas.
            </p>

            <p className="mt-1 text-base leading-7 text-neutral-400">
              {passed
                ? "Superaste el 80% necesario para avanzar a la siguiente sesión."
                : "Necesitas obtener al menos un 80% para avanzar. Puedes revisar tus respuestas y volver a intentarlo."}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-neutral-700 bg-neutral-900/50 p-4">
                <p className="text-sm text-neutral-400">Resultado</p>

                <p className="mt-1 text-xl font-semibold text-neutral-300">
                  {score}%
                </p>
              </div>

              <div className="rounded-xl border border-neutral-700 bg-neutral-900/50 p-4">
                <p className="text-sm text-neutral-400">Correctas</p>

                <p className="mt-1 text-xl font-semibold text-emerald-400">
                  {correctAnswers}
                </p>
              </div>

              <div className="rounded-xl border border-neutral-700 bg-neutral-900/50 p-4">
                <p className="text-sm text-neutral-400">Incorrectas</p>

                <p className="mt-1 text-xl font-semibold text-orange-400">
                  {incorrectAnswers}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-neutral-700 pt-6">
          {!courseCompleted && (
            <button
              type="button"
              disabled={loading}
              onClick={handleRetry}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-orange-400 px-5 py-3 text-sm font-medium text-orange-400 transition hover:bg-orange-400/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw size={18} />

              {loading ? "Generando..." : "Reintentar quiz"}
            </button>
          )}

          {passed && !isLastSession && (
            <button
              type="button"
              onClick={handleContinueCourse}
              className="ml-auto flex cursor-pointer items-center gap-2 rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-orange-300"
            >
              Continuar curso
              <ArrowRight size={18} />
            </button>
          )}

          {passed && isLastSession && (
            <button
              type="button"
              onClick={() =>
                router.push(
                  `/leave-course?status=completed&courseId=${course.id}`,
                )
              }
              className="ml-auto flex cursor-pointer items-center gap-2 rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-orange-300"
            >
              Finalizar curso
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-white">
          Revisión de respuestas
        </h2>

        {questions.map((question, index) => {
          const selectedAnswer = answers[index];

          const isCorrect = selectedAnswer === question.correctAnswer;

          return (
            <div
              key={question.id}
              className={`rounded-2xl border p-5 ${
                isCorrect
                  ? "border-emerald-500/30 bg-emerald-500/5"
                  : "border-orange-500/40 bg-orange-500/5"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-400/10 font-semibold text-orange-400">
                  {index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-base font-semibold leading-6 text-white">
                    {question.question}
                  </p>

                  <div className="mt-4 space-y-2">
                    <p className="text-sm text-neutral-400">
                      Tu respuesta:
                      <span
                        className={`ml-2 font-medium ${
                          isCorrect ? "text-emerald-400" : "text-orange-400"
                        }`}
                      >
                        {selectedAnswer !== null
                          ? question.options[selectedAnswer]
                          : "Sin responder"}
                      </span>
                    </p>

                    {!isCorrect && (
                      <p className="text-sm text-neutral-400">
                        Respuesta correcta:
                        <span className="ml-2 font-medium text-emerald-400">
                          {question.options[question.correctAnswer]}
                        </span>
                      </p>
                    )}

                    <p className="pt-2 text-base leading-7 text-neutral-300">
                      {question.explanation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
