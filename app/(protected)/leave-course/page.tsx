"use client";

import { CourseClosed } from "@/app/components/Course/CourseClosed";
import { useSearchParams } from "next/navigation";

export default function LeaveCoursePage() {
  const searchParams = useSearchParams();
  const courseId = searchParams.get("courseId");
  const status =
    searchParams.get("status") === "completed" ? "completed" : "cancelled";

  return <CourseClosed status={status} courseId={courseId} />;
}
