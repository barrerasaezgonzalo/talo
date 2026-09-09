import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCourse } from "@/app/hooks/useCourse";

export function HomeHero() {
  const { activeCourse } = useCourse();
  const router = useRouter();
  const title = activeCourse
    ? "¡Tienes un curso activo!"
    : "¿Qué quieres aprender?";
  const subTitle = activeCourse
    ? "Ya tienes un curso en progreso. Continúa avanzando en sus sesiones o complétalo antes de crear una nueva ruta de aprendizaje."
    : "Cuéntame qué tema quieres estudiar y Talo creará una ruta guiada con sesiones, contenido y pequeños quiz para ayudarte a avanzar.";

  return (
    <>
      <h1 className="mb-4 mt-2 bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-7xl">
        {title}
      </h1>
      <p className="mb-4 text-base leading-7 text-neutral-300 md:text-lg">
        {subTitle}
      </p>

      {activeCourse && (
        <button
          className="text-orange-400 hover:text-orange-500 cursor-pointer flex items-center gap-2"
          onClick={() => router.replace("/course")}
        >
          Ir a mi curso activo <ArrowRight size={20} />
        </button>
      )}
    </>
  );
}
