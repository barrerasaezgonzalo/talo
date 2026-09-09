"use client";

import { useCourse } from "@/app/hooks/useCourse";
import { LoadingText } from "@/app/components/UI/LoadingText";
import { CourseQuiz } from "@/app/components/Course/CourseQuiz";

export default function CourseQuizPage() {
  const { initialLoading } = useCourse();

  if (initialLoading) {
    return <LoadingText />;
  }

  return <CourseQuiz />;
}
