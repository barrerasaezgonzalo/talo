"use client";

import { HomeHero } from "../components/Home/HomeHero";
import { HomeForm } from "../components/Home/HomeForm";
import { useCourse } from "../hooks/useCourse";
import { LoadingText } from "../components/UI/LoadingText";
import { Dock } from "../components/UI/Dock";

export default function Home() {
  const { initialLoading } = useCourse();

  if (initialLoading) {
    return <LoadingText />;
  }
  return (
    <>
     <div className="group fixed left-0 top-1/2 z-50 -translate-y-1/2">
        <Dock />
      </div>
      <HomeHero />
      <HomeForm />
    </>
  );
}
