import { createClient } from "@/app/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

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
        title,
        description,
        objective,
        estimated_minutes,
        content,
        key_points,
        status,
        quiz_score,
        talo_courses!inner (
          id,
          title,
          topic,
          level,
          user_id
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

    if (session.content?.trim()) {
      return NextResponse.json({
        id: session.id,
        position: session.position,
        title: session.title,
        description: session.description,
        objective: session.objective,
        estimatedMinutes: session.estimated_minutes,
        content: session.content,
        keyPoints: session.key_points,
        status: session.status,
        quizScore: session.quiz_score,
      });
    }

    const course = Array.isArray(session.talo_courses)
      ? session.talo_courses[0]
      : session.talo_courses;

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY no está configurada" },
        { status: 500 },
      );
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          temperature: 0.7,
          messages: [
            {
              role: "system",
              content: `
Eres un experto en enseñanza y diseño instruccional.

Genera el contenido completo de una sesión educativa.

El contenido debe:
- estar escrito en Markdown
- ser claro y progresivo
- adaptarse al nivel del usuario
- explicar conceptos antes de usarlos
- incluir ejemplos prácticos cuando aporten valor
- usar ## y ### para organizar secciones
- usar listas cuando ayuden
- usar bloques de código si el tema lo requiere
- evitar repetir el objetivo y los puntos clave como secciones separadas
- no incluir cuestionarios
- no incluir un título H1
- no incluir texto fuera del contenido educativo
              `.trim(),
            },
            {
              role: "user",
              content: `
Curso: ${course.title}
Tema: ${course.topic}
Nivel: ${course.level}

Sesión ${session.position}: ${session.title}

Descripción:
${session.description}

Objetivo:
${session.objective}

Puntos clave:
${session.key_points.join("\n")}
              `.trim(),
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      const error = await response.text();

      console.error("Groq session error:", error);

      return NextResponse.json(
        { error: "No se pudo generar el contenido" },
        { status: 500 },
      );
    }

    const data = await response.json();

    const content = data.choices?.[0]?.message?.content?.trim();

    if (!content) {
      return NextResponse.json(
        { error: "El contenido generado está vacío" },
        { status: 500 },
      );
    }

    const { error: updateError } = await supabase
      .from("talo_course_sessions")
      .update({
        content,
        updated_at: new Date().toISOString(),
      })
      .eq("id", session.id);

    if (updateError) {
      console.error("Error saving session content:", updateError);

      return NextResponse.json(
        { error: "No se pudo guardar el contenido" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      id: session.id,
      position: session.position,
      title: session.title,
      description: session.description,
      objective: session.objective,
      estimatedMinutes: session.estimated_minutes,
      content,
      keyPoints: session.key_points,
      status: session.status,
      quizScore: session.quiz_score,
    });
  } catch (error) {
    console.error("Error loading session:", error);

    return NextResponse.json(
      { error: "No se pudo cargar la sesión" },
      { status: 500 },
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const updates = await request.json();

    const { data: session, error: sessionError } = await supabase
      .from("talo_course_sessions")
      .select(
        `
        id,
        course_id,
        talo_courses!inner (
          user_id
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

    const { data, error } = await supabase
      .from("talo_course_sessions")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Error updating session:", error);

      return NextResponse.json(
        { error: "No se pudo actualizar la sesión" },
        { status: 500 },
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error updating session:", error);

    return NextResponse.json(
      { error: "No se pudo actualizar la sesión" },
      { status: 500 },
    );
  }
}
