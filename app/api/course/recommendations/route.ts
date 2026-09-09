import { createClient } from "@/app/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { courseId } = await request.json();

    const { data: course } = await supabase
      .from("talo_courses")
      .select("id, title, topic, level, status")
      .eq("id", courseId)
      .eq("user_id", user.id)
      .single();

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
          messages: [
            {
              role: "system",
              content: `
Eres un experto en aprendizaje y diseño de rutas educativas.

Genera exactamente 3 recomendaciones de cursos relacionados con el curso que el usuario acaba de cerrar.

Reglas:
- No recomiendes exactamente el mismo curso.
- Las recomendaciones deben estar relacionadas con el tema original.
- Pueden profundizar, complementar o expandir el aprendizaje.
- Cada recomendación debe tener un título breve y un resumen de máximo 2 frases.
- Devuelve SOLO JSON válido.
- No incluyas Markdown ni texto adicional.

Formato:
{
  "recommendations": [
    {
      "title": "Título del curso",
      "summary": "Resumen corto"
    }
  ]
}
              `.trim(),
            },
            {
              role: "user",
              content: `
Curso: ${course?.title}
Tema: ${course?.topic}
Nivel: ${course?.level}
Estado: ${course?.status}
              `.trim(),
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "No se pudieron generar recomendaciones" },
        { status: 500 },
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content?.trim();

    if (!content) {
      return NextResponse.json(
        { error: "La respuesta de recomendaciones está vacía" },
        { status: 500 },
      );
    }

    const parsed = JSON.parse(content);

    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json(
      { error: "No se pudieron generar recomendaciones" },
      { status: 500 },
    );
  }
}
