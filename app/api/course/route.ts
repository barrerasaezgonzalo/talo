import { createClient } from "@/app/lib/supabase/server";
import { GeneratedCourse } from "@/app/types";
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

    const { data: course, error: courseError } = await supabase
      .from("talo_courses")
      .select("*")
      .eq("user_id", user.id)
      .eq("status", "active")
      .maybeSingle();

    if (courseError) {
      console.error("Error loading course:", courseError);

      return NextResponse.json(
        { error: "No se pudo cargar el curso" },
        { status: 500 },
      );
    }

    if (!course) {
      return NextResponse.json(null);
    }

    const { data: sessions, error: sessionsError } = await supabase
      .from("talo_course_sessions")
      .select("*")
      .eq("course_id", course.id)
      .order("position", { ascending: true });

    if (sessionsError) {
      console.error("Error loading sessions:", sessionsError);

      return NextResponse.json(
        { error: "No se pudieron cargar las sesiones" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      id: course.id,
      title: course.title,
      topic: course.topic,
      level: course.level,
      totalSessions: course.total_sessions,
      estimatedMinutes: course.estimated_minutes,
      description: course.description,
      status: course.status,
      sessions: sessions.map((session) => ({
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
      })),
    });
  } catch (error) {
    console.error("Error loading active course:", error);

    return NextResponse.json(
      { error: "No se pudo cargar el curso" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { topic, level, duration } = await request.json();

    if (!topic?.trim()) {
      return NextResponse.json(
        { error: "El tema es obligatorio" },
        { status: 400 },
      );
    }

    if (!level) {
      return NextResponse.json(
        { error: "El nivel es obligatorio" },
        { status: 400 },
      );
    }

    const totalSessions = Number(duration);

    if (
      !Number.isInteger(totalSessions) ||
      totalSessions < 1 ||
      totalSessions > 12
    ) {
      return NextResponse.json(
        { error: "La cantidad de sesiones no es válida" },
        { status: 400 },
      );
    }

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
          response_format: {
            type: "json_object",
          },
          messages: [
            {
              role: "system",
              content: `
Eres un experto en diseño instruccional.

Crea la estructura de un curso personalizado.

Devuelve únicamente JSON válido con esta estructura:

{
  "title": "string",
  "description": "string",
  "estimatedMinutes": number,
  "sessions": [
    {
      "position": number,
      "title": "string",
      "description": "string",
      "objective": "string",
      "estimatedMinutes": number,
      "keyPoints": ["string"]
    }
  ]
}

Reglas:
- Debe haber exactamente ${totalSessions} sesiones.
- position comienza en 1.
- Las sesiones deben avanzar de forma progresiva.
- description explica brevemente qué se aprenderá.
- objective debe ser concreto.
- keyPoints debe tener entre 3 y 5 elementos.
- No generes contenido completo de las sesiones.
- No generes quizzes.
- No generes ids.
- No generes status.
- No generes quizScore.
- No incluyas Markdown fuera de strings.
- No incluyas ningún texto fuera del JSON.
`.trim(),
            },
            {
              role: "user",
              content: `
Crea un curso personalizado con estos datos:

Tema: ${topic.trim()}
Nivel: ${level}
Cantidad de sesiones: ${totalSessions}
              `.trim(),
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      const error = await response.text();

      console.error("Groq error:", error);

      return NextResponse.json(
        { error: "No se pudo generar el curso" },
        { status: 500 },
      );
    }

    const data = await response.json();

    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "La respuesta del modelo está vacía" },
        { status: 500 },
      );
    }

    const course: GeneratedCourse = JSON.parse(content);

    const { data: savedCourse, error: courseError } = await supabase
      .from("talo_courses")
      .insert({
        user_id: user.id,
        title: course.title,
        topic: topic.trim(),
        level,
        total_sessions: totalSessions,
        estimated_minutes: course.estimatedMinutes,
        description: course.description,
        status: "active",
      })
      .select()
      .single();

    if (courseError || !savedCourse) {
      console.error("Error saving course:", courseError);

      return NextResponse.json(
        { error: "No se pudo guardar el curso" },
        { status: 500 },
      );
    }

    const sessionsToInsert = course.sessions.map((session) => ({
      course_id: savedCourse.id,
      position: session.position,
      title: session.title,
      description: session.description,
      objective: session.objective,
      estimated_minutes: session.estimatedMinutes,
      content: "",
      key_points: session.keyPoints,
      status: session.position === 1 ? "active" : "locked",
      quiz_score: null,
    }));

    const { data: savedSessions, error: sessionsError } = await supabase
      .from("talo_course_sessions")
      .insert(sessionsToInsert)
      .select()
      .order("position", { ascending: true });

    if (sessionsError) {
      console.error("Error saving sessions:", sessionsError);

      await supabase
        .from("talo_courses")
        .delete()
        .eq("id", savedCourse.id)
        .eq("user_id", user.id);

      return NextResponse.json(
        { error: "No se pudieron guardar las sesiones" },
        { status: 500 },
      );
    }

    if (
      !course.title ||
      !course.description ||
      !Array.isArray(course.sessions) ||
      course.sessions.length !== totalSessions
    ) {
      return NextResponse.json(
        { error: "El curso generado no tiene un formato válido" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      id: savedCourse.id,
      title: savedCourse.title,
      topic: savedCourse.topic,
      level: savedCourse.level,
      totalSessions: savedCourse.total_sessions,
      estimatedMinutes: savedCourse.estimated_minutes,
      description: savedCourse.description,
      status: savedCourse.status,
      sessions: savedSessions.map((session) => ({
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
      })),
    });
  } catch (error) {
    console.error("Error generating course:", error);

    return NextResponse.json(
      { error: "No se pudo generar el curso" },
      { status: 500 },
    );
  }
}
