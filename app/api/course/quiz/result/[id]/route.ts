import { createClient } from "@/app/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { score } = await request.json();

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { data: session, error: sessionError } = await supabase
      .from("talo_course_sessions")
      .select(
        `
        id,
        course_id,
        position,
        quiz_score,
        talo_courses!inner (
          id,
          user_id,
          total_sessions
        )
      `,
      )
      .eq("id", id)
      .eq("talo_courses.user_id", user.id)
      .single();

    if (sessionError || !session) {
      return NextResponse.json(
        { error: "Sesión no encontrada" },
        { status: 404 },
      );
    }

    const bestScore = Math.max(session.quiz_score ?? 0, score);

    const passed = score >= 80;

    const { error: updateSessionError } = await supabase
      .from("talo_course_sessions")
      .update({
        quiz_score: bestScore,
        ...(passed && { status: "completed" }),
      })
      .eq("id", session.id);

    if (updateSessionError) {
      return NextResponse.json(
        { error: "No se pudo actualizar la sesión" },
        { status: 500 },
      );
    }

    const course = Array.isArray(session.talo_courses)
      ? session.talo_courses[0]
      : session.talo_courses;

    if (!passed) {
      return NextResponse.json({
        score: bestScore,
        passed: false,
        completedCourse: false,
      });
    }

    const isLastSession = session.position >= course.total_sessions;

    if (isLastSession) {
      const { error: courseError } = await supabase
        .from("talo_courses")
        .update({
          status: "completed",
          updated_at: new Date().toISOString(),
        })
        .eq("id", session.course_id)
        .eq("user_id", user.id);

      if (courseError) {
        return NextResponse.json(
          { error: "No se pudo completar el curso" },
          { status: 500 },
        );
      }

      return NextResponse.json({
        score: bestScore,
        passed: true,
        completedCourse: true,
      });
    }

    const { data: nextSession, error: nextSessionError } = await supabase
      .from("talo_course_sessions")
      .update({
        status: "active",
        updated_at: new Date().toISOString(),
      })
      .eq("course_id", session.course_id)
      .eq("position", session.position + 1)
      .select("id")
      .single();

    if (nextSessionError) {
      return NextResponse.json(
        { error: "No se pudo desbloquear la siguiente sesión" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      score: bestScore,
      passed: true,
      completedCourse: false,
      nextSessionId: nextSession.id,
    });
  } catch {
    return NextResponse.json(
      { error: "Error al guardar el resultado" },
      { status: 500 },
    );
  }
}
