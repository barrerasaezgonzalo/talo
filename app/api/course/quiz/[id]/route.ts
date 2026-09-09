import { createClient } from "@/app/lib/supabase/server";
import { GeneratedQuiz } from "@/app/types";
import { NextResponse } from "next/server";

export async function POST(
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
        title,
        description,
        objective,
        content,
        key_points,
        talo_courses!inner (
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

    if (!session.content?.trim()) {
      return NextResponse.json(
        { error: "La sesión todavía no tiene contenido" },
        { status: 400 },
      );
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
          temperature: 0.8,
          response_format: {
            type: "json_object",
          },
          messages: [
            {
              role: "system",
              content: `
Eres un experto en evaluación educativa.

Genera un cuestionario basado exclusivamente en el contenido de la sesión entregada.

Devuelve únicamente JSON válido con esta estructura:

{
  "questions": [
    {
      "question": "string",
      "options": [
        "string",
        "string",
        "string",
        "string"
      ],
      "correctAnswer": 0,
      "explanation": "string"
    }
  ]
}

Reglas:
- Genera exactamente 5 preguntas.
- Cada pregunta debe tener exactamente 4 alternativas.
- Debe existir exactamente una única respuesta correcta.
- Antes de devolver cada pregunta, verifica individualmente las 4 alternativas contra la pregunta completa.
- Si dos o más alternativas pueden considerarse correctas, reescribe la pregunta o las alternativas hasta que exista una sola respuesta correcta.
- No uses respuestas parcialmente correctas como distractores.
- No uses alternativas equivalentes, sinónimas o que expresen la misma idea con otras palabras.
- Evita alternativas del tipo "todas las anteriores" o "ninguna de las anteriores".
- correctAnswer debe ser el índice de la única respuesta correcta: 0, 1, 2 o 3.
- Distribuye las respuestas correctas entre distintas posiciones.
- Las preguntas deben comprobar comprensión, no memorización literal.
- No preguntes nada que no esté explicado en la sesión.
- Evita preguntas ambiguas.
- explanation debe justificar por qué esa alternativa es la única correcta.
- Adapta la dificultad al nivel "${course.level}".
- Escribe todo en español.
- No uses Markdown en las preguntas, alternativas ni explicaciones.
- Todo el texto debe ser texto plano.
- No incluyas texto fuera del JSON.
- No uses símbolos de formato como **, *, _, #, \` o >.
              `.trim(),
            },
            {
              role: "user",
              content: `
Sesión: ${session.title}

Descripción:
${session.description}

Objetivo:
${session.objective}

Puntos clave:
${session.key_points.join("\n")}

Contenido:
${session.content}
              `.trim(),
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      const error = await response.text();

      console.error("Groq quiz error:", error);

      return NextResponse.json(
        { error: "No se pudo generar el cuestionario" },
        { status: 500 },
      );
    }

    const data = await response.json();

    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "El cuestionario generado está vacío" },
        { status: 500 },
      );
    }

    const quiz: GeneratedQuiz = JSON.parse(content);

    if (!Array.isArray(quiz.questions) || quiz.questions.length !== 5) {
      return NextResponse.json(
        { error: "El cuestionario generado no es válido" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      sessionId: session.id,
      questions: quiz.questions.map((question, index) => ({
        id: index + 1,
        ...question,
      })),
    });
  } catch (error) {
    console.error("Error generating quiz:", error);

    return NextResponse.json(
      { error: "No se pudo generar el cuestionario" },
      { status: 500 },
    );
  }
}
