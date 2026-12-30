import { Footer } from "../components/UI/Footer/Footer";
import { Header } from "../components/UI/Header/Header";
import { Toast } from "../components/UI/Toast";
import { CourseProvider } from "../providers/CourseProvider";
import { ToastProvider } from "../providers/ToastProvider";
import { redirect } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import { Nav } from "../components/UI/Header/Nav";
import { ScrollToTop } from "../components/UI/ScrollToTop";
import { Dock } from "../components/UI/Dock";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-neutral-900 text-neutral-300">
      <div className="group fixed left-0 top-1/2 z-50 -translate-y-1/2">
        <Dock />
      </div>
      <ToastProvider>
        <CourseProvider>
          <Header />
          <nav className="flex justify-between mx-8 mt-4 md:hidden">
            <Nav />
          </nav>
          <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-8">
            {children}
            <Toast />
            <Footer />
          </section>
        </CourseProvider>
      </ToastProvider>
      <ScrollToTop />
    </main>
  );
}
