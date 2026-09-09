# Talo

Talo es una aplicación de aprendizaje guiado que genera cursos personalizados con inteligencia artificial.

El usuario elige un tema, nivel y duración, y Talo construye una ruta de aprendizaje dividida en sesiones. Cada sesión incluye contenido educativo y un quiz para validar el avance.

## Características

- Generación de cursos personalizados con IA
- Cursos organizados en sesiones secuenciales
- Contenido educativo generado bajo demanda
- Quiz por sesión
- Progreso automático
- Reintentos ilimitados
- Historial de cursos completados y abandonados
- Detalle de sesiones anteriores
- Recomendaciones de nuevos cursos
- Autenticación con Google
- Diseño responsive

## Flujo

1. Elige qué quieres aprender.
2. Selecciona tu nivel y cantidad de sesiones.
3. Talo genera una ruta personalizada.
4. Avanza por cada sesión.
5. Completa el quiz con al menos un 80%.
6. Desbloquea la siguiente sesión.
7. Al completar el curso, recibe nuevas recomendaciones.

## Tecnologías

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase
- Groq
- lucide-react
- react-markdown
- remark-gfm

## Inteligencia artificial

Talo utiliza modelos disponibles a través de Groq para generar:

- estructura de los cursos
- contenido de las sesiones
- quizzes
- recomendaciones de cursos relacionados

## Base de datos

Supabase se utiliza para:

- autenticación
- almacenamiento de cursos
- sesiones
- progreso
- resultados de quiz
- historial

## Desarrollo local

Instala las dependencias:

```bash
npm install
```

Crea un archivo `.env.local` con las variables necesarias:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GROQ_API_KEY=
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en:

```text
http://localhost:3000
```

## Verificación

Antes de publicar una nueva versión:

```bash
npm run lint
npm run build
npx knip
```

## Estado

Primera versión funcional.

Talo permite completar el flujo completo desde la creación de un curso hasta su finalización, incluyendo sesiones, quizzes, historial y recomendaciones.
