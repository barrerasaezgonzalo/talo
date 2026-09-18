import { useCourse } from "@/app/hooks/useCourse";
import { Clock, BookOpen, Unplug } from "lucide-react";
import { useEffect, useState } from "react";
import { CoursePlanItem } from "./CoursePlanItem";
import { formatMinutes } from "@/app/utils";
import { HomeForm } from "../Home/HomeForm";

export function CoursePlan() {
  const [confirmAbandon, setConfirmAbandon] = useState(false);
  const {
    course,
    activeCourse,
    progress,
    completedSessions,
    handleAbandonCourse,
  } = useCourse();

  useEffect(() => {
    if (course?.title) {
      const timer = setTimeout(() => {
        document.title = course.title;
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [course]);

  const title = activeCourse
    ? "¡Este es tu curso activo!"
    : "¡No tienes un curso activo!";
  const subTitle = activeCourse
    ? "Este es tu curso personalizado. Puedes revisar cada sesión a tu ritmo y completar tus quiz para avanzar. Tu progreso se guarda automáticamente, así que puedes continuar cuando quieras desde donde lo dejaste."
    : "No tienes un curso activo en este momento. Acá puedes generar uno nuevo eligiendo el tema, nivel y duración que prefieras.";

  return (
    <>
      <h1 className="mb-4 mt-2 bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-7xl">
        {title}
      </h1>
      <p className="mb-4 text-base leading-7 text-neutral-300 md:text-lg">
        {subTitle}
      </p>

      {!activeCourse ? (
        <HomeForm />
      ) : (
        <div className="rounded-lg border border-neutral-700 bg-neutral-800 p-6 shadow-xl md:p-8">
          <h1 className="mt-3 text-3xl font-semibold text-white">
            {course?.title}
          </h1>

          <div className="flex items-center justify-between text-sm mt-4">
            <span className="text-neutral-300">Progreso actual</span>
            <span
              className={` font-medium ${
                progress >= 50 ? "text-emerald-400" : "text-orange-400"
              }`}
            >
              {progress}%
            </span>
          </div>

          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-neutral-700">
            <div
              className={`h-full rounded-full transition-all  
                ${progress >= 50 ? "bg-emerald-400" : "bg-orange-400"}`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-4 pt-4">
            <p className="flex items-center gap-2 text-sm">
              <BookOpen className="hidden md:flex h-5 w-5 text-orange-400" />
              {completedSessions} / {course?.totalSessions}{" "}
              {course?.totalSessions === 1 ? "sesión" : "sesiones"}
            </p>

            <p className="flex items-center gap-2 text-sm">
              <Clock className="hidden md:flex h-5 w-5 text-orange-400" />
              {course && formatMinutes(course.estimatedMinutes)} aprox.
            </p>

            <div className="ml-auto">
              {!confirmAbandon ? (
                <button
                  type="button"
                  onClick={() => setConfirmAbandon(true)}
                  className="flex cursor-pointer items-center gap-2 text-sm text-neutral-400 transition hover:text-orange-400"
                >
                  <Unplug className="hidden md:flex h-5 w-5 text-orange-400" />
                  Abandonar curso
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-neutral-300">
                    ¿Abandonar curso?
                  </span>

                  <button
                    type="button"
                    onClick={() => setConfirmAbandon(false)}
                    className="cursor-pointer text-sm text-neutral-400 transition hover:text-white"
                  >
                    No
                  </button>

                  <button
                    type="button"
                    onClick={handleAbandonCourse}
                    className="cursor-pointer text-sm font-medium text-orange-400 transition hover:text-orange-300"
                  >
                    Sí
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8">
            <p className="text-white text-xl font-semibold">Descripción</p>

            <p className="mt-2 text-sm leading-6 text-neutral-300">
              {course?.description}
            </p>
          </div>

          <div className="mt-4">
            <p className="text-white text-xl font-semibold">Sesiones</p>

            <div className="text-sm mt-4 space-y-2">
              {course?.sessions.map((session) => (
                <CoursePlanItem key={session.id} session={session} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
