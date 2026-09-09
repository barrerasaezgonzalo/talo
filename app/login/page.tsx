"use client";

import { ArrowRight } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { Logo } from "../components/UI/Header/Logo";

export default function Login() {
  const { loginWithGoogle } = useAuth();

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-900 px-5 text-neutral-300">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <Logo />

          <h1 className="bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-4xl font-semibold tracking-tight text-transparent md:text-5xl mt-8">
            Bienvenido a Talo
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-neutral-400">
            Aprende paso a paso con cursos creados según lo que quieres aprender
            y el nivel que necesitas.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-700 bg-neutral-800 p-6 shadow-xl md:p-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-white">Comencemos</h2>

            <p className="mt-2 text-base leading-6 text-neutral-400">
              Entra con Google para guardar tus cursos, sesiones y progreso.
            </p>
          </div>

          <button
            type="button"
            onClick={loginWithGoogle}
            className="mt-7 flex h-12 w-full cursor-pointer items-center rounded-xl bg-orange-400 px-4 font-medium text-neutral-950 transition hover:bg-orange-300"
          >
            <span className="mx-auto">Continuar con Google</span>

            <ArrowRight size={18} />
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-neutral-500">
          Aprende a tu ritmo. Una sesión a la vez.
        </p>
      </div>
    </main>
  );
}
