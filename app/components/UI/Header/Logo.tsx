"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";

export function Logo() {
  const router = useRouter();
  return (
    <button className="cursor-pointer" onClick={() => router.push("/")}>
      <Image src="/logo.png" alt="Talo" width={80} height={30} priority />
    </button>
  );
}
