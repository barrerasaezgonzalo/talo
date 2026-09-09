"use client";

import { useEffect, useState } from "react";
import { LoadingText } from "../UI/LoadingText";
import { HistoryEmpty } from "./HistoryEmpty";
import { HistoryItem } from "./HistoryItem";
import { useHistory } from "@/app/hooks/useHistory";

export function HistoryList() {
  const { courseHistory, loadCourseHistory, loadingHistory, activeCourse } =
    useHistory();

  const [courseToDelete, setCourseToDelete] = useState<string | null>(null);

  useEffect(() => {
    loadCourseHistory();
  }, [loadCourseHistory]);

  if (loadingHistory) {
    return <LoadingText />;
  }

  if (courseHistory.length === 0) {
    return <HistoryEmpty hasActiveCourse={activeCourse} />;
  }

  return (
    <>
      <h1 className="mb-4 mt-2 bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-7xl">
        Historial de Cursos
      </h1>

      <p className="mb-8 text-base leading-7 text-neutral-300 md:text-lg">
        Revisa los cursos que has completado y vuelve a sus sesiones cuando
        quieras. Tu historial te permite ver lo que aprendiste, recordar los
        temas clave y seguir construyendo sobre tu progreso.
      </p>

      <div className="rounded-lg border border-neutral-700 bg-neutral-800 p-6 shadow-xl md:p-8">
        <section className="mx-auto w-full max-w-6xl">
          <div className="space-y-2">
            {courseHistory.map((course) => (
              <HistoryItem
                key={course.id}
                course={course}
                courseToDelete={courseToDelete}
                setCourseToDelete={setCourseToDelete}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
