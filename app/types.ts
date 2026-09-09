type SessionStatus = "locked" | "active" | "completed";
type CourseStatus = "active" | "completed" | "cancelled";

type CourseSession = {
  id: string;
  position: number;
  title: string;
  description: string;
  objective: string;
  estimatedMinutes: number;
  content: string;
  keyPoints: string[];
  status: SessionStatus;
  quizScore: number;
};

export type Course = {
  id: string;
  title: string;
  topic: string;
  level: string;
  totalSessions: number;
  estimatedMinutes: number;
  description: string;
  status: CourseStatus;
  sessions: CourseSession[];
};

export type CoursePlanItemProps = {
  session: CourseSession;
};

type GeneratedSession = {
  position: number;
  title: string;
  description: string;
  objective: string;
  estimatedMinutes: number;
  keyPoints: string[];
};

export type GeneratedCourse = {
  title: string;
  description: string;
  estimatedMinutes: number;
  sessions: GeneratedSession[];
};

type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type Quiz = {
  sessionId: string;
  questions: QuizQuestion[];
};

type GeneratedQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type GeneratedQuiz = {
  questions: GeneratedQuestion[];
};

export type CourseQuizFinishedProps = {
  session: CourseSession;
  questions: QuizQuestion[];
  answers: (number | null)[];
  correctAnswers: number;
  incorrectAnswers: number;
  score: number;
  passed: boolean;
  resultMessage: string;
  loading: boolean;
  handleRetry: () => Promise<void>;
  handleBackToSession: () => void;
  handleContinueCourse: () => void;
};

export type ToastType = "success" | "error" | "info";

export type Toast = {
  message: string;
  type: ToastType;
};

export type CourseHistoryItem = {
  id: string;
  title: string;
  description?: string;
  status: "completed" | "cancelled";
  totalSessions: number;
  completedSessions?: number;
  sessions: CourseHistorySession[];
};

export type HistoryEmptyProps = {
  hasActiveCourse: boolean;
};

export type HistoryItemProps = {
  course: CourseHistoryItem;
  courseToDelete: string | null;
  setCourseToDelete: (id: string | null) => void;
};

export type CourseClosedProps = {
  status: "completed" | "cancelled";
  courseId: string | null;
};

type CourseHistorySession = {
  id: string;
  position: number;
  title: string;
  description: string;
  objective?: string;
  content?: string | null;
  quizScore?: number | null;
  status: "locked" | "active" | "completed";
};

export type CourseRecommendation = {
  title: string;
  summary: string;
};
