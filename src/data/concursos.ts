import type { Concurso } from "./types";

export const CONCURSOS: Concurso[] = [
  {
    id: "bb-2025",
    name: "Banco do Brasil — Escriturário",
    org: "Banco do Brasil",
    banca: "Cesgranrio",
    year: 2025,
    vacancies: 4200,
    salary: "R$ 4.080",
    status: "previsto",
    featured: true,
    subjects: ["portugues", "raciocinio", "informatica", "matematica", "atualidades"],
    guide: {
      overview:
        "Guia completo para Escriturário do BB: edital típico, peso das disciplinas e rotina de estudo semanal. Foque em português e matemática financeira — historicamente as matérias que mais separam a nota de corte.",
      stages: [
        "Prova objetiva (conhecimentos básicos + específicos)",
        "Avaliação de saúde e documentos",
        "Curso de formação",
      ],
      tips: [
        "Treine leitura dinâmica de enunciados longos da Cesgranrio.",
        "Reserve 40% do tempo para Português + Matemática.",
        "Simule provas cronometradas no modo padrão uma vez por semana.",
      ],
    },
  },
  {
    id: "inss-2025",
    name: "INSS — Técnico do Seguro Social",
    org: "INSS",
    banca: "Cebraspe",
    year: 2025,
    vacancies: 1000,
    salary: "R$ 5.905",
    status: "previsto",
    subjects: ["portugues", "raciocinio", "direito-const", "direito-admin", "informatica"],
    guide: {
      overview:
        "O Técnico do Seguro Social exige domínio de legislação previdenciária e interpretação literal. Cebraspe cobra certo/errado — treine eliminação rápida de assertivas.",
      stages: [
        "Prova objetiva estilo certo/errado",
        "Prova discursiva (quando prevista)",
        "Investigação social / documentação",
      ],
      tips: [
        "Pratique questões Cebraspe: uma assertiva errada zera o item.",
        "Mapeie artigos da CF/88 ligados à Seguridade Social.",
        "Use o modo jogo para reforçar velocidade em RLM.",
      ],
    },
  },
  {
    id: "tj-sp-escrevente",
    name: "TJ-SP — Escrevente Técnico Judiciário",
    org: "Tribunal de Justiça de SP",
    banca: "Vunesp",
    year: 2024,
    vacancies: 1500,
    salary: "R$ 6.250",
    status: "encerrado",
    subjects: ["portugues", "direito-const", "direito-admin", "raciocinio", "atualidades"],
    guide: {
      overview:
        "Escrevente do TJ-SP é um dos mais disputados do Judiciário estadual. Vunesp prioriza português normativo e noções de direito processual.",
      stages: [
        "Prova objetiva",
        "Prova prática de digitação (quando prevista)",
        "Investigação social",
      ],
      tips: [
        "Revise ortografia, concordância e regência com foco Vunesp.",
        "Monte um caderno de jurisprudência mínima de STF/STJ.",
        "Alterne modo padrão (explicações) e modo jogo (retenção).",
      ],
    },
  },
  {
    id: "receita-auditor",
    name: "Receita Federal — Auditor-Fiscal",
    org: "Receita Federal",
    banca: "Esaf / Cebraspe",
    year: 2025,
    vacancies: 230,
    salary: "R$ 22.000+",
    status: "previsto",
    subjects: [
      "portugues",
      "raciocinio",
      "direito-const",
      "direito-admin",
      "contabilidade",
      "matematica",
    ],
    guide: {
      overview:
        "Auditor-Fiscal exige profundidade em direito tributário, contabilidade e raciocínio quantitativo. Ciclo longo: planeje 12–18 meses.",
      stages: [
        "Prova objetiva multiphase",
        "Prova discursiva / estudo de caso",
        "Curso de formação",
      ],
      tips: [
        "Priorize contabilidade pública e legislação tributária.",
        "Faça blocos de 20 questões com revisão ativa das erradas.",
        "Use streaks no modo jogo só depois de dominar a teoria.",
      ],
    },
  },
];

export function getConcurso(id: string) {
  return CONCURSOS.find((c) => c.id === id);
}
