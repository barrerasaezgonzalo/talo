"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/hooks/useAuth";
import { LogOut } from "lucide-react";

export function Session() {
  const router = useRouter();
  const { user, loading, confirmLogout, setConfirmLogout, logout } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return null;
  }
  if (!user) {
    return null;
  }

  if (confirmLogout) {
    return (
      <div className="ml-auto flex items-center gap-3">
        <span className="text-sm text-neutral-300">¿salir?</span>

        <button
          type="button"
          onClick={() => setConfirmLogout(false)}
          className="cursor-pointer text-sm text-neutral-400 transition hover:text-white"
        >
          no
        </button>

        <button
          type="button"
          onClick={logout}
          className="cursor-pointer text-sm text-orange-400 transition hover:text-orange-500"
        >
          sí
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirmLogout(true)}
      className="ml-auto flex cursor-pointer items-center gap-2 rounded border border-orange-400 px-4 py-2 text-sm text-orange-400 transition hover:border-orange-500 hover:text-orange-500"
    >
      <LogOut size={17} />
      salir
    </button>
  );
}
