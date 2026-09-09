"use client";

import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
  useEffect,
  useCallback,
} from "react";
import { Course, CourseHistoryItem, Quiz } from "../types";
import { useToast } from "../hooks/useToast";

type CourseContextType = {
  topic: string;
  setTopic: Dispatch<SetStateAction<string>>;
  level: string;
  setLevel: Dispatch<SetStateAction<string>>;
  duration: string;
  setDuration: Dispatch<SetStateAction<string>>;
  course: Course | null;
  setCourse: Dispatch<SetStateAction<Course | null>>;
  loadingCourse: boolean;
  setLoadingCourse: Dispatch<SetStateAction<boolean>>;
  loadingQuiz: boolean;
  setLoadingQuiz: Dispatch<SetStateAction<boolean>>;
  loadingHistory: boolean;
  setLoadingHistory: Dispatch<SetStateAction<boolean>>;
  clearCourse: () => void;
  resetForm: () => void;
  initialLoading: boolean;
  quiz: Quiz | null;
  setQuiz: Dispatch<SetStateAction<Quiz | null>>;
  courseHistory: CourseHistoryItem[];
  loadCourseHistory: () => void;
  removeCourseFromHistory: (courseId: string) => void;
  activeCourse: boolean;
};

export const CourseContext = createContext<CourseContextType | null>(null);

export function CourseProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("basic");
  const [duration, setDuration] = useState("6");
  const [course, setCourse] = useState<Course | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [loadingCourse, setLoadingCourse] = useState(false);
  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [courseHistory, setCourseHistory] = useState<CourseHistoryItem[]>([]);
  const { showToast } = useToast();

  const removeCourseFromHistory = (courseId: string) => {
    setCourseHistory((current) =>
      current.filter((course) => course.id !== courseId),
    );
  };

  const clearCourse = () => {
    setCourse(null);
  };

  const resetForm = () => {
    setTopic("");
    setLevel("basic");
    setDuration("6");
  };

  const loadCourseHistory = useCallback(async () => {
    try {
      setLoadingHistory(true);
      const response = await fetch("/api/course/history");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setCourseHistory(data);
    } catch (error) {
      showToast(
        error instanceof Error
          ? error.message
          : "No se pudo cargar el historial",
        "error",
      );
    } finally {
      setLoadingHistory(false);
    }
  }, [showToast]);

  const activeCourse = !initialLoading && course?.status === "active";

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const response = await fetch("/api/course");
        if (!response.ok) {
          return;
        }
        const data = await response.json();
        setCourse(data);
      } catch (error) {
        showToast(
          error instanceof Error ? error.message : "Ocurrió un error",
          "error",
        );
      } finally {
        setInitialLoading(false);
      }
    };
    loadCourse();
  }, [showToast]);

  return (
    <CourseContext.Provider
      value={{
        topic,
        setTopic,
        level,
        setLevel,
        duration,
        setDuration,
        course,
        setCourse,
        loadingCourse,
        setLoadingCourse,
        loadingQuiz,
        setLoadingQuiz,
        clearCourse,
        resetForm,
        initialLoading,
        setLoadingHistory,
        quiz,
        setQuiz,
        courseHistory,
        loadCourseHistory,
        loadingHistory,
        removeCourseFromHistory,
        activeCourse,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}
