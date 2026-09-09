"use client";

import { useCallback, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "./useToast";
import { CourseContext } from "../providers/CourseProvider";
import { CourseRecommendation } from "../types";

export function useCourse() {
  const router = useRouter();
  const context = useContext(CourseContext);
  const { showToast } = useToast();
  const [loadingSessionId, setLoadingSessionId] = useState<string | null>(null);

  if (!context) {
    throw new Error("useCourse debe usarse dentro de CourseProvider");
  }
  const {
    topic,
    setTopic,
    level,
    setLevel,
    duration,
    setDuration,
    loadingCourse,
    setLoadingCourse,
    loadingQuiz,
    setLoadingQuiz,
    resetForm,
    course,
    setCourse,
    initialLoading,
    quiz,
    setQuiz,
    activeCourse,
  } = context;

  const completedSessions =
    course?.sessions.filter((session) => session.status === "completed")
      .length ?? 0;
  const totalSessions = course?.totalSessions ?? 0;
  const progress =
    totalSessions > 0
      ? Math.round((completedSessions / totalSessions) * 100)
      : 0;

  const handleGenerateCourse = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (!topic.trim() || loadingCourse) return;

    setLoadingCourse(true);
    try {
      const response = await fetch("/api/course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, level, duration }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      setCourse(data);
      resetForm();
      router.push("/course");
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "No se pudo generar el curso",
        "error",
      );
    } finally {
      setLoadingCourse(false);
    }
  };

  const handleOpenSession = async (sessionId: string) => {
    try {
      setLoadingSessionId(sessionId);
      const response = await fetch(`/api/course/session/${sessionId}`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      setCourse((current) => {
        if (!current) return current;
        return {
          ...current,
          sessions: current.sessions.map((session) =>
            session.id === sessionId ? { ...session, ...data } : session,
          ),
        };
      });
      router.push(`/course/${sessionId}`);
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "No se pudo generar la sesión",
        "error",
      );
    } finally {
      setLoadingSessionId(null);
    }
  };

  const handleAbandonCourse = async () => {
    if (!course) return;

    try {
      const response = await fetch(`/api/course/${course.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: "cancelled",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      const courseId = course.id;

      setCourse((current) =>
        current
          ? {
              ...current,
              status: "cancelled",
            }
          : current,
      );

      router.replace(`/leave-course?status=cancelled&courseId=${courseId}`);
    } catch (error) {
      showToast(
        error instanceof Error
          ? error.message
          : "No se pudo abandonar el curso",
        "error",
      );
    }
  };

  const [recommendedCourses, setRecommendedCourses] = useState<
    CourseRecommendation[]
  >([]);

  const loadRecommendations = useCallback(
    async (courseId: string) => {
      try {
        const response = await fetch("/api/course/recommendations", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            courseId,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error);
        }

        setRecommendedCourses(data.recommendations);
      } catch (error) {
        showToast(
          error instanceof Error
            ? error.message
            : "No se pudieron cargar las recomendaciones",
          "error",
        );
      }
    },
    [showToast],
  );

  const handleSelectTopic = (topic: string) => {
    setTopic(topic);
    router.push("/");
  };

  return {
    topic,
    setTopic,
    level,
    setLevel,
    duration,
    setDuration,
    loadingCourse,
    setLoadingCourse,
    loadingQuiz,
    setLoadingQuiz,
    handleGenerateCourse,
    course,
    setCourse,
    progress,
    completedSessions,
    initialLoading,
    handleOpenSession,
    quiz,
    setQuiz,
    loadingSessionId,
    activeCourse,
    handleAbandonCourse,
    recommendedCourses,
    loadRecommendations,
    handleSelectTopic,
    router,
  };
}
