import { createClient } from "@/app/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("talo_courses")
      .select(
        `
                id,
                title,
                description,
                status,
                total_sessions,
                sessions:talo_course_sessions (
                status,id,position,title,quiz_score,description,content
                )
            `,
      )
      .eq("user_id", user.id)
      .in("status", ["completed", "cancelled"])
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "No se pudo cargar el historial" },
        { status: 500 },
      );
    }

    const courses = data.map((course) => {
      return {
        id: course.id,
        title: course.title,
        description: course.description,
        status: course.status,
        totalSessions: course.total_sessions,
        sessions: course.sessions.map((session) => ({
          id: session.id,
          position: session.position,
          title: session.title,
          description: session.description,
          content: session.content,
          status: session.status,
          quizScore: session.quiz_score,
        })),
      };
    });

    return NextResponse.json(courses);
  } catch {
    return NextResponse.json(
      { error: "No se pudo cargar el historial" },
      { status: 500 },
    );
  }
}
