"use client";

import { CourseSession } from "@/app/components/Course/CourseSession";
import { LoadingText } from "@/app/components/UI/LoadingText";
import { useCourse } from "@/app/hooks/useCourse";

export default function CourseSessionPage() {
  const { initialLoading } = useCourse();

  if (initialLoading) {
    return <LoadingText />;
  }

  return <CourseSession />;
}
