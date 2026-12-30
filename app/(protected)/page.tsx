"use client";

import { HomeHero } from "../components/Home/HomeHero";
import { HomeForm } from "../components/Home/HomeForm";
import { useCourse } from "../hooks/useCourse";
import { LoadingText } from "../components/UI/LoadingText";

export default function Home() {
  const { initialLoading } = useCourse();

  if (initialLoading) {
    return <LoadingText />;
  }
  return (
    <>     
      <HomeHero />
      <HomeForm />
    </>
  );
}
