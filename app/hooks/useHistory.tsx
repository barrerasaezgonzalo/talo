"use client";

import { useContext } from "react";
import { useToast } from "./useToast";
import { CourseContext } from "../providers/CourseProvider";
import { CourseHistoryItem } from "../types";

export function useHistory() {
  const context = useContext(CourseContext);
  const { showToast } = useToast();

  if (!context) {
    throw new Error("useHistory debe usarse dentro de CourseProvider");
  }
  const {
    course,
    courseHistory,
    loadCourseHistory,
    loadingHistory,
    removeCourseFromHistory,
    activeCourse,
  } = context;

  const handleDeleteCourse = async (courseId: string) => {
    try {
      const response = await fetch(`/api/course/${courseId}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      removeCourseFromHistory(courseId);
      showToast("Curso eliminado correctamente", "success");
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "No se pudo eliminar el curso",
        "error",
      );
    }
  };

  const getCourseProgress = (course: CourseHistoryItem) => {
    const completedSessions = course.completedSessions ?? 0;

    return course.totalSessions > 0
      ? Math.round((completedSessions / course.totalSessions) * 100)
      : 0;
  };

  return {
    course,
    courseHistory,
    loadCourseHistory,
    loadingHistory,
    handleDeleteCourse,
    getCourseProgress,
    activeCourse,
  };
}
