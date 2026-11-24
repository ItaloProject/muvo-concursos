export type Difficulty = "facil" | "medio" | "dificil";

export type QuizMode = "standard" | "game";

export type SubjectId =
  | "portugues"
  | "raciocinio"
  | "informatica"
  | "direito-admin"
  | "direito-const"
  | "atualidades"
  | "matematica"
  | "contabilidade";

export interface Subject {
  id: SubjectId;
  name: string;
  short: string;
  questionCount: number;
}

export interface Concurso {
  id: string;
  name: string;
  org: string;
  banca: string;
  year: number;
  vacancies: number;
  salary: string;
  status: "aberto" | "previsto" | "encerrado";
  featured?: boolean;
  subjects: SubjectId[];
  guide: {
    overview: string;
    stages: string[];
    tips: string[];
  };
}

export interface QuestionOption {
  id: string;
  label: string;
  text: string;
}

export interface Question {
  id: string;
  concursoId: string;
  subjectId: SubjectId;
  difficulty: Difficulty;
  stem: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
  tags: string[];
}

export interface QuizAnswer {
  questionId: string;
  selectedOptionId: string | null;
  correct: boolean;
  timeMs: number;
}

export interface QuizSessionResult {
  mode: QuizMode;
  concursoId: string;
  subjectId: SubjectId | "misto";
  answers: QuizAnswer[];
  score: number;
  streakMax: number;
  xp: number;
}
