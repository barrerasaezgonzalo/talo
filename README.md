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

## Capturas

<img width="1551" height="892" alt="Captura desde 2026-09-09 08-16-00" src="https://github.com/user-attachments/assets/9f9a5667-6c60-40f0-85ce-515b2b9ae596" />
<img width="1551" height="892" alt="Captura desde 2026-09-09 08-16-15" src="https://github.com/user-attachments/assets/fed4966a-9674-4880-8fe6-a4720f57b088" />
<img width="1551" height="892" alt="Captura desde 2026-09-09 08-17-24" src="https://github.com/user-attachments/assets/4cccdcb7-20d5-4866-8ca9-bca176f1b718" />
<img width="1551" height="892" alt="Captura desde 2026-09-09 08-18-05" src="https://github.com/user-attachments/assets/2d6c1e71-e56c-4ea9-988d-0312e1068386" />
<img width="1551" height="892" alt="Captura desde 2026-09-09 08-18-17" src="https://github.com/user-attachments/assets/fb7c8216-5fbe-4458-a627-8668328c5ab8" />
<img width="1551" height="892" alt="Captura desde 2026-09-09 08-18-29" src="https://github.com/user-attachments/assets/b29b1d1f-90ac-48b2-ac2b-5b4b55523dbf" />
<img width="1551" height="892" alt="Captura desde 2026-09-09 08-18-51" src="https://github.com/user-attachments/assets/de84b4c2-868d-42d2-9231-6fb9dc01a42d" />
<img width="1551" height="892" alt="Captura desde 2026-09-09 08-19-33" src="https://github.com/user-attachments/assets/5a6333f2-c731-4994-bb6f-e3e28e0ada4f" />

## Vercel URL

https://talo-plum.vercel.app/login
