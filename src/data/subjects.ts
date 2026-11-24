import type { Subject, SubjectId } from "./types";

export const SUBJECTS: Record<SubjectId, Subject> = {
  portugues: {
    id: "portugues",
    name: "Língua Portuguesa",
    short: "Português",
    questionCount: 12,
  },
  raciocinio: {
    id: "raciocinio",
    name: "Raciocínio Lógico",
    short: "RLM",
    questionCount: 10,
  },
  informatica: {
    id: "informatica",
    name: "Informática",
    short: "TI",
    questionCount: 8,
  },
  "direito-admin": {
    id: "direito-admin",
    name: "Direito Administrativo",
    short: "Dir. Admin.",
    questionCount: 14,
  },
  "direito-const": {
    id: "direito-const",
    name: "Direito Constitucional",
    short: "Dir. Const.",
    questionCount: 14,
  },
  atualidades: {
    id: "atualidades",
    name: "Atualidades",
    short: "Atual.",
    questionCount: 6,
  },
  matematica: {
    id: "matematica",
    name: "Matemática",
    short: "Mat.",
    questionCount: 10,
  },
  contabilidade: {
    id: "contabilidade",
    name: "Contabilidade Pública",
    short: "Contábil",
    questionCount: 8,
  },
};
