export type QuizDiagram = {
  type: "svg";
  content: string; // sanitized SVG markup
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  diagram?: QuizDiagram | null;
};

export type Quiz = {
  id: string;
  title: string;
  subject: string;
  grade: string;
  topic?: string | null;
  questions: QuizQuestion[];
  created_by: string | null;
  /** false = draft: only admins can see it. Missing/true = live for users. */
  published?: boolean;
  created_at: string;
};

export const QUIZ_GRADES = [
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
  "TVET",
  "University",
] as const;