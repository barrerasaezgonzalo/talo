"use client";

import { useEffect } from "react";
import { useCourse } from "@/app/hooks/useCourse";
import { CourseClosedProps } from "@/app/types";
import { ArrowRight, BookOpen } from "lucide-react";

export function CourseClosed({ status, courseId }: CourseClosedProps) {
  const isCompleted = status === "completed";
  const { recommendedCourses, loadRecommendations, handleSelectTopic } =
    useCourse();

  useEffect(() => {
    if (!courseId) return;

    loadRecommendations(courseId);
  }, [courseId, loadRecommendations]);

  return (
    <>
      <h1 className="mb-4 mt-2 bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-7xl">
        {isCompleted ? "Curso completado" : "Curso abandonado"}
      </h1>

      <p className="mb-8 text-base leading-7 text-neutral-300 md:text-lg">
        {isCompleted
          ? "Terminaste todas las sesiones y superaste los controles del curso. Ya tienes una base nueva sobre la que puedes seguir construyendo."
          : "No todos los cursos encajan con el momento o con lo que necesitas aprender. Lo que alcanzaste a revisar sigue siendo parte de tu recorrido."}
      </p>

      <div className="-mx-2 rounded-lg border border-neutral-700 bg-neutral-800 shadow-xl md:p-8">
        <p className="mb-4 text-base">
          Cada paso que das para aprender algo nuevo suma. No importa si
          completaste este curso o decidiste dejarlo hasta aquí: lo importante
          es seguir explorando, practicando y construyendo conocimiento a tu
          propio ritmo.
        </p>

        <div className="flex items-center gap-2">
          <BookOpen size={20} className="text-orange-400 hidden md:flex" />

          <h2 className="pl-2 text-xl font-semibold text-white">
            Cursos recomendados
          </h2>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {recommendedCourses.map((course) => (
            <button
              key={course.title}
              type="button"
              onClick={() => handleSelectTopic(course.title)}
              className="group cursor-pointer rounded-xl border border-neutral-700 bg-neutral-900/50 p-4 text-left transition hover:border-orange-400/50"
            >
              <p className="font-semibold text-white">{course.title}</p>

              <p className="mt-2 text-sm leading-6 text-neutral-400">
                {course.summary}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-orange-400">
                Crear curso
                <ArrowRight size={16} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
