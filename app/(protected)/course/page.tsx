"use client";

import { CoursePlan } from "@/app/components/Course/CoursePlan";
import { LoadingText } from "@/app/components/UI/LoadingText";
import { useCourse } from "@/app/hooks/useCourse";

export default function CoursePage() {
  const { initialLoading } = useCourse();

  if (initialLoading) {
    return <LoadingText />;
  }

  return <CoursePlan />;
}
