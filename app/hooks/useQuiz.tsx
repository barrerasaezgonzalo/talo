"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCourse } from "./useCourse";
import { useToast } from "./useToast";

export function useQuiz() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { showToast } = useToast();
  const {
    quiz,
    setQuiz,
    course,
    setCourse,
    loadingQuiz,
    setLoadingQuiz,
    activeCourse,
  } = useCourse();

  const questions = quiz?.sessionId === params.id ? quiz.questions : [];
  const session = course?.sessions.find((session) => session.id === params.id);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [finished, setFinished] = useState(false);
  const [savingResult, setSavingResult] = useState(false);

  useEffect(() => {
    if (!quiz || quiz.sessionId !== params.id) {
      router.replace(`/course/${params.id}`);
    }
  }, [quiz, params.id, router]);

  const question = questions[currentQuestion];
  const selectedOption = answers[currentQuestion] ?? null;
  const questionProgress =
    questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;
  const correctAnswers = questions.filter(
    (question, index) => answers[index] === question.correctAnswer,
  ).length;
  const incorrectAnswers = questions.length - correctAnswers;
  const score =
    questions.length > 0
      ? Math.round((correctAnswers / questions.length) * 100)
      : 0;
  const passed = score >= 80;
  const resultMessage =
    score >= 80
      ? "¡Muy bien!"
      : score >= 60
        ? "Estuviste cerca"
        : score >= 40
          ? "Buen intento"
          : "Vamos de nuevo";

  const handleSelectOption = (index: number) => {
    setAnswers((current) => {
      const next =
        current.length === questions.length
          ? [...current]
          : Array(questions.length).fill(null);

      next[currentQuestion] = index;

      return next;
    });
  };

  const handlePrevious = () => {
    if (currentQuestion === 0) return;
    setCurrentQuestion((current) => current - 1);
  };

  const handleNext = async () => {
    if (selectedOption === null) return;

    if (currentQuestion !== questions.length - 1) {
      setCurrentQuestion((current) => current + 1);
      return;
    }

    if (savingResult) return;

    const finalAnswers = [...answers];

    const finalCorrectAnswers = questions.filter(
      (question, index) => finalAnswers[index] === question.correctAnswer,
    ).length;

    const finalScore = Math.round(
      (finalCorrectAnswers / questions.length) * 100,
    );

    setSavingResult(true);

    try {
      const response = await fetch(`/api/course/quiz/result/${params.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ score: finalScore }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      const currentSession = course?.sessions.find(
        (session) => session.id === params.id,
      );

      setCourse((current) => {
        if (!current || !currentSession) return current;

        return {
          ...current,
          status: data.completedCourse ? "completed" : current.status,
          sessions: current.sessions.map((session) => {
            if (session.id === params.id) {
              return {
                ...session,
                quizScore: data.score,
                status: data.passed ? "completed" : session.status,
              };
            }

            if (
              data.passed &&
              session.position === currentSession.position + 1
            ) {
              return {
                ...session,
                status: "active",
              };
            }

            return session;
          }),
        };
      });

      if (data.completedCourse) {
        router.replace(`/leave-course?status=completed&courseId=${course?.id}`);
        return;
      }

      setFinished(true);
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "Ocurrió un error",
        "error",
      );
    } finally {
      setSavingResult(false);
    }
  };

  const handleStartQuiz = async (sessionId: string, retry = false) => {
    if (loadingQuiz) return;

    setLoadingQuiz(true);

    try {
      const response = await fetch(`/api/course/quiz/${sessionId}`, {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setQuiz(data);

      if (retry) {
        setAnswers(Array(data.questions.length).fill(null));
        setCurrentQuestion(0);
        setFinished(false);
        return;
      }

      router.push(`/quiz/${sessionId}`);
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "No se pudo generar el quiz",
        "error",
      );
    } finally {
      setLoadingQuiz(false);
    }
  };

  const handleRetry = async () => {
    await handleStartQuiz(params.id, true);
  };
  const handleBackToSession = () => {
    router.push(`/course/${params.id}`);
  };
  const handleContinueCourse = () => {
    router.push("/course");
  };
  const isValidQuiz =
    Boolean(quiz) && quiz?.sessionId === params.id && questions.length > 0;

  return {
    course,
    setCourse,
    questions,
    question,
    session,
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
    isValidQuiz,
    handleSelectOption,
    handlePrevious,
    handleNext,
    handleRetry,
    handleBackToSession,
    handleContinueCourse,
    handleStartQuiz,
    savingResult,
    activeCourse,
    router,
  };
}
