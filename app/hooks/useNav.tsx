"use client";

import { usePathname } from "next/navigation";

export function useNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isCourse =
    pathname === "/course" ||
    pathname.startsWith("/course/") ||
    pathname.startsWith("/quiz");
  const isHistory = pathname === "/history" || pathname.startsWith("/history/");

  return {
    isHome,
    isCourse,
    isHistory,
  };
}
