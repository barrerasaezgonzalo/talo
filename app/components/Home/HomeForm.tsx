import { useCourse } from "@/app/hooks/useCourse";
import { ArrowRight, ChevronDown, X } from "lucide-react";

export function HomeForm() {
  const {
    topic,
    setTopic,
    level,
    setLevel,
    duration,
    setDuration,
    loadingCourse,
    handleGenerateCourse,
    activeCourse,
  } = useCourse();

  const disabled = activeCourse || loadingCourse || !topic.trim();

  return (
    <div className="mt-6 rounded-lg border border-neutral-700 bg-neutral-800 p-6 shadow-xl md:p-8">
      <form onSubmit={handleGenerateCourse}>
        <div className="grid gap-6">
          <div>
            <label
              htmlFor="topic"
              className="mb-2 block text-sm font-medium text-neutral-300"
            >
              Tema que quieres aprender
            </label>

            <div className="relative">
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                id="topic"
                type="text"
                placeholder="Ej: React, fotografía urbana, historia de Chile..."
                className="h-12 w-full rounded border border-white/40 bg-neutral-800 px-4 pr-11 text-base text-neutral-400 outline-none transition placeholder:text-neutral-400 focus:border-orange-400"
              />

              {topic && (
                <button
                  type="button"
                  onClick={() => setTopic("")}
                  title="Limpiar tema"
                  aria-label="Limpiar tema"
                  className="absolute right-3 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center text-neutral-500 transition hover:text-white"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="level"
                className="mb-2 block text-sm font-medium text-neutral-300"
              >
                Nivel
              </label>

              <div className="relative">
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  id="level"
                  className="h-12 w-full appearance-none rounded border border-white/40 px-4 pr-10 text-base outline-none text-neutral-400"
                >
                  <option value="basic" className="bg-neutral-800">
                    Básico
                  </option>
                  <option value="intermediate" className="bg-neutral-800">
                    Intermedio
                  </option>
                  <option value="advanced" className="bg-neutral-800">
                    Avanzado
                  </option>
                </select>

                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-neutral-300"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="duration"
                className="mb-2 block text-sm font-medium text-neutral-300"
              >
                Duración
              </label>
              <div className="relative">
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  id="duration"
                  className="h-12 w-full appearance-none rounded border border-white/40 px-4 pr-10 text-base  outline-none text-neutral-400"
                >
                  {["1", "2", "4", "6", "8", "10"].map((session) => {
                    return (
                      <option
                        value={session}
                        key={session}
                        className="bg-neutral-800"
                      >
                        {session} {session === "1" ? "Sesión" : "Sesiones"}
                      </option>
                    );
                  })}
                </select>

                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-neutral-300"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={disabled}
            className="mt-1 flex h-13 w-full cursor-pointer items-center rounded bg-orange-400 px-5 text-base text-neutral-950 transition hover:bg-orange-500 disabled:opacity-30 disabled:bg-orange-400"
          >
            <span className="mx-auto">
              {loadingCourse ? "Generando..." : "Generar curso"}
            </span>
            <ArrowRight size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}
