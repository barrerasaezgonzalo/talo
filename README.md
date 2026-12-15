# Talo

**AI-powered personalized learning platform.**

Talo transforms any learning goal into a structured, personalized course using artificial intelligence.

Users choose a topic, their current knowledge level and the desired course duration. Talo generates a tailored learning path divided into sequential sessions, each containing educational content and an interactive quiz to validate understanding.

The platform guides learners through their courses, tracks their progress and recommends what to learn next.

**[Live Demo](https://talo-plum.vercel.app/login)**

---

## Features

- **AI-generated courses:** Personalized learning paths based on topic, level and duration.
- **Structured learning:** Courses organized into sequential learning sessions.
- **Dynamic content:** Educational material generated on demand.
- **Interactive assessments:** Quizzes for every learning session.
- **Progress tracking:** Automatic progress updates as users complete sessions.
- **Learning validation:** A minimum score of 80% is required to unlock the next session.
- **Unlimited retries:** Users can retry quizzes without restrictions.
- **Course history:** Access completed and abandoned courses.
- **Session history:** Review previously completed learning sessions.
- **Smart recommendations:** Discover related courses after completing a learning path.
- **Authentication:** Google sign-in.
- **Responsive interface:** Designed for different screen sizes.

## How it works

1. Choose a topic or a template you want to learn.
2. Select your knowledge level and course duration.
3. Talo generates a personalized learning path.
4. Start learning through sequential sessions.
5. Complete the quiz with a minimum score of 80%.
6. Unlock the next session and continue progressing.
7. Finish the course and discover new learning recommendations.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Next.js, TypeScript |
| Styling | Tailwind CSS |
| Backend & Database | Supabase |
| AI Integration | Groq |
| UI Icons | Lucide React |
| Content Rendering | React Markdown, Remark GFM |
| Deployment | Vercel |

## AI Integration

Talo uses language models available through Groq to dynamically generate learning content.

AI is integrated into four core parts of the application:

- **Course generation:** Creates structured learning paths based on user preferences.
- **Session generation:** Produces educational content tailored to each course.
- **Quiz generation:** Creates assessments to evaluate learning progress.
- **Course recommendations:** Suggests related topics for continued learning.

## Data & Persistence

Supabase handles the application's authentication and data persistence.

The platform stores and manages:

- User authentication.
- Generated courses.
- Learning sessions.
- Course progress.
- Quiz results.
- Completed and abandoned course history.

## Local Development

### Prerequisites

- Node.js
- npm
- Supabase project
- Groq API key

### Installation

Clone the repository:

```bash
git clone https://github.com/barrerasaezgonzalo/talo.git
cd talo
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GROQ_API_KEY=
```

Configure the values using your Supabase project credentials and Groq API key.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

Before deploying a new version, run:

```bash
npm run lint
npm run build
npx knip
```

These checks help validate code quality, production builds and unused dependencies.

## Project Status

**Functional first release.**

Talo supports the complete learning journey, from personalized course generation to course completion, including session progression, quizzes, progress tracking, history and recommendations.

## Screenshots

### Learning Experience

<p align="center">
  <img src="https://github.com/user-attachments/assets/9f9a5667-6c60-40f0-85ce-515b2b9ae596" width="100%" alt="Course creation"/>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/fed4966a-9674-4880-8fe6-a4720f57b088" width="100%" alt="Active learning course"/>
</p>

### Course Content & Assessments

<p align="center">
  <img src="https://github.com/user-attachments/assets/4cccdcb7-20d5-4866-8ca9-bca176f1b718" width="100%" alt="Learning session"/>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/2d6c1e71-e56c-4ea9-988d-0312e1068386" width="100%" alt="Interactive quiz"/>
</p>

### Progress & Learning History

<p align="center">
  <img src="https://github.com/user-attachments/assets/fb7c8216-5fbe-4458-a627-8668328c5ab8" width="100%" alt="Course progress"/>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/b29b1d1f-90ac-48b2-ac2b-5b4b55523dbf" width="100%" alt="Course history"/>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/5a6333f2-c731-4994-bb6f-e3e28e0ada4f" width="100%" alt="Learning review"/>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/2d6c1e71-e56c-4ea9-988d-0312e1068386" width="100%" alt="Learning assessment"/>
</p>

---

**Built with React, Next.js, TypeScript and AI.**