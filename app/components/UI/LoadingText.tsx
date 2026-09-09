import { LoaderCircle } from "lucide-react";

export function LoadingText() {
  return (
    <div className="flex min-h-[532px] items-center justify-center">
      <div className="flex items-center gap-3">
        <LoaderCircle size={28} className="animate-spin text-orange-400" />
        <p className="text-xl font-medium text-neutral-300">Cargando...</p>
      </div>
    </div>
  );
}
