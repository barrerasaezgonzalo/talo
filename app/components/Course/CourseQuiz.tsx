"use client";

import { useEffect } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useQuiz } from "@/app/hooks/useQuiz";
import { CourseQuizFinished } from "./CourseQuizFinished";

export function CourseQuiz() {
  const {
    course,
    activeCourse,
    question,
    session,
    router,
    questions,
    currentQuestion,
    selectedOption,
    answers,
    finished,
    questionProgress,
    correctAnswers,
    incorrectAnswers,
    score,
    passed,
    resultMessage,
    loadingQuiz,
    savingResult,
    isValidQuiz,
    handleSelectOption,
    handlePrevious,
    handleNext,
    handleRetry,
    handleBackToSession,
    handleContinueCourse,
  } = useQuiz();

  useEffect(() => {
    if (finished) return;

    if (!course) {
      router.replace("/");
      return;
    }

    if (course.status === "completed") {
      router.replace(`/leave-course?status=completed&courseId=${course?.id}`);
      return;
    }

    if (!activeCourse) {
      router.replace("/");
      return;
    }

    if (!isValidQuiz || !question || !session) {
      router.replace("/course");
    }
  }, [course, activeCourse, isValidQuiz, question, session, router, finished]);

  if (
    !course ||
    (!activeCourse && !finished) ||
    !isValidQuiz ||
    !question ||
    !session
  ) {
    return null;
  }

  if (finished) {
    return (
      <CourseQuizFinished
        session={session}
        questions={questions}
        answers={answers}
        correctAnswers={correctAnswers}
        incorrectAnswers={incorrectAnswers}
        score={score}
        passed={passed}
        resultMessage={resultMessage}
        loading={loadingQuiz}
        handleRetry={handleRetry}
        handleBackToSession={handleBackToSession}
        handleContinueCourse={handleContinueCourse}
      />
    );
  }

  return (
    <div className="mt-4 rounded-lg border border-neutral-700 bg-neutral-800 p-6 shadow-xl md:p-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleBackToSession}
          className="flex cursor-pointer items-center gap-2 text-orange-400"
        >
          <ArrowLeft size={25} className="hidden md:flex" />

          <div className="text-xl text-left font-semibold">
            Quiz sesión {session.position}
            {session.title ? ` - ${session.title}` : ""}
          </div>
        </button>

        <span className="text-sm text-neutral-400">
          Pregunta {currentQuestion + 1} de {questions.length}
        </span>
      </div>

      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-neutral-700">
        <div
          className="h-full rounded-full bg-orange-400 transition-all duration-300"
          style={{
            width: `${questionProgress}%`,
          }}
        />
      </div>

      <div className="mt-8">
        <h1 className="text-2xl font-semibold leading-8 text-white">
          {question.question}
        </h1>

        <div className="mt-6 grid gap-3">
          {question.options.map((option, index) => {
            const isSelected = selectedOption === index;

            return (
              <button
                key={`${question.id}-${index}`}
                type="button"
                onClick={() => handleSelectOption(index)}
                className={`flex min-h-14 cursor-pointer items-center gap-4 rounded-xl border px-4 py-3 text-left text-base transition ${
                  isSelected
                    ? "border-orange-400 bg-orange-400/10 text-white"
                    : "border-neutral-700 bg-neutral-900/40 text-neutral-300 hover:border-neutral-500"
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                    isSelected
                      ? "border-orange-400 bg-orange-400 text-neutral-950"
                      : "border-neutral-600 text-neutral-400"
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </div>

                <span className="flex-1">{option}</span>

                {isSelected && (
                  <CheckCircle2 size={19} className="text-orange-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-col md:flex-row items-center justify-between border-t border-neutral-700 pt-6">
        <button
          type="button"
          disabled={currentQuestion === 0}
          onClick={handlePrevious}
          className="flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-400 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-30 mb-4"
        >
          <ArrowLeft size={18} />
          Pregunta anterior
        </button>

        <button
          type="button"
          disabled={selectedOption === null || savingResult}
          onClick={handleNext}
          className="flex cursor-pointer items-center gap-2 rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-orange-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {savingResult
            ? "Guardando..."
            : currentQuestion === questions.length - 1
              ? "Finalizar quiz"
              : "Siguiente pregunta"}

          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
