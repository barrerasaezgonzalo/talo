"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCourse } from "@/app/hooks/useCourse";
import { topics } from "@/app/constants";
import { shuffleArray } from "@/app/utils";

export function Footer() {
  const router = useRouter();
  const { setTopic } = useCourse();
  const shuffleTopics = shuffleArray(topics);

  const [randomTopics] = useState<string[]>(() =>
    [...shuffleTopics].sort(() => Math.random() - 0.5).slice(0, 7),
  );

  const handleSelectTopic = (topic: string) => {
    setTopic(topic);
    router.push("/");
  };

  return (
    <footer className="mt-8">
      <p className="text-center text-base leading-7 text-neutral-300">
        Aprende a tu ritmo. Elige un tema y construye una ruta clara para
        avanzar sesión a sesión.
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {randomTopics.map((topic) => (
          <button
            suppressHydrationWarning
            key={topic}
            type="button"
            onClick={(event) =>
              handleSelectTopic(event.currentTarget.textContent)
            }
            className="cursor-pointer rounded border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm text-neutral-400 transition hover:border-neutral-600 hover:text-neutral-200"
          >
            {topic}
          </button>
        ))}
      </div>
    </footer>
  );
}
