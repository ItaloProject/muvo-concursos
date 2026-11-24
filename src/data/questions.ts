import type { Question } from "./types";

export const QUESTIONS: Question[] = [
  {
    id: "q-pt-01",
    concursoId: "bb-2025",
    subjectId: "portugues",
    difficulty: "medio",
    stem: "Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão.",
    options: [
      { id: "a", label: "A", text: "Fazem dois anos que ela mora aqui." },
      { id: "b", label: "B", text: "Haviam muitos candidatos na sala." },
      { id: "c", label: "C", text: "Faz dois anos que ela mora aqui." },
      { id: "d", label: "D", text: "Existe dúvidas sobre o edital." },
      { id: "e", label: "E", text: "Bateu três horas no relógio da praça." },
    ],
    correctOptionId: "c",
    explanation:
      "O verbo 'fazer' indicando tempo decorrido é impessoal e fica no singular: 'Faz dois anos...'. 'Haver' no sentido de existir também é impessoal.",
    tags: ["concordância", "norma-padrão"],
  },
  {
    id: "q-pt-02",
    concursoId: "inss-2025",
    subjectId: "portugues",
    difficulty: "facil",
    stem: "Em 'O servidor cujo relatório foi aprovado será promovido', o termo 'cujo' estabelece relação de:",
    options: [
      { id: "a", label: "A", text: "Posse / pertencimento" },
      { id: "b", label: "B", text: "Lugar" },
      { id: "c", label: "C", text: "Tempo" },
      { id: "d", label: "D", text: "Causa" },
      { id: "e", label: "E", text: "Finalidade" },
    ],
    correctOptionId: "a",
    explanation:
      "'Cujo' é pronome relativo que indica posse entre o antecedente e o termo seguinte (relatório do servidor).",
    tags: ["pronomes", "sintaxe"],
  },
  {
    id: "q-pt-03",
    concursoId: "tj-sp-escrevente",
    subjectId: "portugues",
    difficulty: "medio",
    stem: "Assinale a opção em que o emprego da crase está correto.",
    options: [
      { id: "a", label: "A", text: "Fui à pé até a sede." },
      { id: "b", label: "B", text: "Entreguei o processo à chefe imediata." },
      { id: "c", label: "C", text: "Refiro-me à esta norma." },
      { id: "d", label: "D", text: "Chegamos à uma conclusão." },
      { id: "e", label: "E", text: "Voltei à casa de madrugada (sentido de Lar)." },
    ],
    correctOptionId: "b",
    explanation:
      "Há crase diante de palavra feminina determinada: 'à chefe'. Não há crase em 'a pé', 'a esta', 'a uma' nem em 'casa' no sentido de Lar.",
    tags: ["crase"],
  },
  {
    id: "q-rlm-01",
    concursoId: "bb-2025",
    subjectId: "raciocinio",
    difficulty: "medio",
    stem: "Se todo A é B e algum C é A, então é correto concluir que:",
    options: [
      { id: "a", label: "A", text: "Todo C é B" },
      { id: "b", label: "B", text: "Algum C é B" },
      { id: "c", label: "C", text: "Nenhum C é B" },
      { id: "d", label: "D", text: "Todo B é C" },
      { id: "e", label: "E", text: "Algum B não é A" },
    ],
    correctOptionId: "b",
    explanation:
      "Se algum C é A e todo A é B, esse 'algum C' também é B. Não se pode generalizar para 'todo C'.",
    tags: ["proposições", "silogismo"],
  },
  {
    id: "q-rlm-02",
    concursoId: "tj-sp-escrevente",
    subjectId: "raciocinio",
    difficulty: "dificil",
    stem: "Em uma sequência, cada termo é a soma dos dois anteriores: 3, 5, 8, 13, 21, ?. Qual é o próximo termo?",
    options: [
      { id: "a", label: "A", text: "26" },
      { id: "b", label: "B", text: "29" },
      { id: "c", label: "C", text: "34" },
      { id: "d", label: "D", text: "33" },
      { id: "e", label: "E", text: "32" },
    ],
    correctOptionId: "c",
    explanation: "Sequência de Fibonacci deslocada: 13+21 = 34.",
    tags: ["sequências"],
  },
  {
    id: "q-rlm-03",
    concursoId: "inss-2025",
    subjectId: "raciocinio",
    difficulty: "facil",
    stem: "A negação de 'Todo servidor é pontual' é:",
    options: [
      { id: "a", label: "A", text: "Nenhum servidor é pontual" },
      { id: "b", label: "B", text: "Algum servidor não é pontual" },
      { id: "c", label: "C", text: "Todo servidor não é pontual" },
      { id: "d", label: "D", text: "Algum servidor é pontual" },
      { id: "e", label: "E", text: "Nem todo servidor não é pontual" },
    ],
    correctOptionId: "b",
    explanation:
      "A negação de 'Todo S é P' é 'Algum S não é P' (existe pelo menos um contraexemplo).",
    tags: ["negação"],
  },
  {
    id: "q-ti-01",
    concursoId: "bb-2025",
    subjectId: "informatica",
    difficulty: "facil",
    stem: "No Windows, o atalho Ctrl + Shift + Esc abre diretamente:",
    options: [
      { id: "a", label: "A", text: "Explorador de Arquivos" },
      { id: "b", label: "B", text: "Gerenciador de Tarefas" },
      { id: "c", label: "C", text: "Painel de Controle" },
      { id: "d", label: "D", text: "Configurações" },
      { id: "e", label: "E", text: "Prompt de Comando" },
    ],
    correctOptionId: "b",
    explanation: "Ctrl + Shift + Esc abre o Gerenciador de Tarefas diretamente.",
    tags: ["windows", "atalhos"],
  },
  {
    id: "q-ti-02",
    concursoId: "bb-2025",
    subjectId: "informatica",
    difficulty: "medio",
    stem: "Em redes, o protocolo HTTPS utiliza, por padrão, a porta:",
    options: [
      { id: "a", label: "A", text: "21" },
      { id: "b", label: "B", text: "25" },
      { id: "c", label: "C", text: "80" },
      { id: "d", label: "D", text: "443" },
      { id: "e", label: "E", text: "3389" },
    ],
    correctOptionId: "d",
    explanation: "HTTPS usa a porta 443; HTTP usa 80.",
    tags: ["redes", "segurança"],
  },
  {
    id: "q-da-01",
    concursoId: "inss-2025",
    subjectId: "direito-admin",
    difficulty: "medio",
    stem: "São atributos do ato administrativo, EXCETO:",
    options: [
      { id: "a", label: "A", text: "Presunção de legitimidade" },
      { id: "b", label: "B", text: "Autoexecutoriedade" },
      { id: "c", label: "C", text: "Imperatividade" },
      { id: "d", label: "D", text: "Tipicidade" },
      { id: "e", label: "E", text: "Disponibilidade" },
    ],
    correctOptionId: "e",
    explanation:
      "Atributos clássicos: presunção de legitimidade, imperatividade, autoexecutoriedade e tipicidade. Disponibilidade não é atributo do ato administrativo.",
    tags: ["atos administrativos"],
  },
  {
    id: "q-da-02",
    concursoId: "receita-auditor",
    subjectId: "direito-admin",
    difficulty: "dificil",
    stem: "A anulação do ato administrativo pela própria Administração ocorre quando há:",
    options: [
      { id: "a", label: "A", text: "Conveniência e oportunidade" },
      { id: "b", label: "B", text: "Ilegalidade" },
      { id: "c", label: "C", text: "Merecimento do servidor" },
      { id: "d", label: "D", text: "Excesso de poder discricionário lícito" },
      { id: "e", label: "E", text: "Mudança de governo" },
    ],
    correctOptionId: "b",
    explanation:
      "Anulação (ex officio ou judicial) ataca ilegalidade; revogação ataca mérito (conveniência/oportunidade).",
    tags: ["anulação", "revogação"],
  },
  {
    id: "q-dc-01",
    concursoId: "inss-2025",
    subjectId: "direito-const",
    difficulty: "medio",
    stem: "Segundo a CF/88, a Seguridade Social compreende um conjunto integrado de ações destinado a assegurar os direitos relativos a:",
    options: [
      { id: "a", label: "A", text: "Saúde, previdência e assistência social" },
      { id: "b", label: "B", text: "Apenas previdência e assistência" },
      { id: "c", label: "C", text: "Educação, saúde e moradia" },
      { id: "d", label: "D", text: "Trabalho, renda e previdência" },
      { id: "e", label: "E", text: "Saúde e educação exclusivamente" },
    ],
    correctOptionId: "a",
    explanation:
      "Art. 194, CF/88: Seguridade Social = saúde, previdência e assistência social.",
    tags: ["CF88", "seguridade"],
  },
  {
    id: "q-dc-02",
    concursoId: "tj-sp-escrevente",
    subjectId: "direito-const",
    difficulty: "medio",
    stem: "São cláusulas pétreas da CF/88, EXCETO:",
    options: [
      { id: "a", label: "A", text: "Forma federativa de Estado" },
      { id: "b", label: "B", text: "Voto direto, secreto, universal e periódico" },
      { id: "c", label: "C", text: "Separação dos Poderes" },
      { id: "d", label: "D", text: "Direitos e garantias individuais" },
      { id: "e", label: "E", text: "Forma de governo parlamentarista" },
    ],
    correctOptionId: "e",
    explanation:
      "Art. 60, §4º: federação, voto, separação de Poderes e direitos/garantias individuais. O Brasil adota republica presidencialista — parlamentarismo não é cláusula pétrea.",
    tags: ["cláusulas pétreas"],
  },
  {
    id: "q-mat-01",
    concursoId: "bb-2025",
    subjectId: "matematica",
    difficulty: "medio",
    stem: "Um capital de R$ 2.000 aplicado a juros simples de 2% ao mês, durante 5 meses, rende de juros:",
    options: [
      { id: "a", label: "A", text: "R$ 100" },
      { id: "b", label: "B", text: "R$ 200" },
      { id: "c", label: "C", text: "R$ 220" },
      { id: "d", label: "D", text: "R$ 240" },
      { id: "e", label: "E", text: "R$ 180" },
    ],
    correctOptionId: "b",
    explanation: "J = C·i·t = 2000 · 0,02 · 5 = R$ 200.",
    tags: ["juros simples"],
  },
  {
    id: "q-mat-02",
    concursoId: "bb-2025",
    subjectId: "matematica",
    difficulty: "facil",
    stem: "30% de 250 é igual a:",
    options: [
      { id: "a", label: "A", text: "65" },
      { id: "b", label: "B", text: "70" },
      { id: "c", label: "C", text: "75" },
      { id: "d", label: "D", text: "80" },
      { id: "e", label: "E", text: "85" },
    ],
    correctOptionId: "c",
    explanation: "0,30 × 250 = 75.",
    tags: ["porcentagem"],
  },
  {
    id: "q-at-01",
    concursoId: "tj-sp-escrevente",
    subjectId: "atualidades",
    difficulty: "facil",
    stem: "No contexto brasileiro, o Sistema Único de Saúde (SUS) é regido principalmente pelos princípios de:",
    options: [
      { id: "a", label: "A", text: "Universalidade, integralidade e equidade" },
      { id: "b", label: "B", text: "Seletividade, residualidade e focalização" },
      { id: "c", label: "C", text: "Privatização, coparticipação e meritocracia" },
      { id: "d", label: "D", text: "Centralização, especialidade e exclusividade" },
      { id: "e", label: "E", text: "Contributividade, capitalização e mutualidade" },
    ],
    correctOptionId: "a",
    explanation:
      "Princípios doutrinários do SUS: universalidade, integralidade e equidade.",
    tags: ["SUS", "políticas públicas"],
  },
  {
    id: "q-ct-01",
    concursoId: "receita-auditor",
    subjectId: "contabilidade",
    difficulty: "dificil",
    stem: "Na contabilidade pública, o regime orçamentário da despesa é, em regra:",
    options: [
      { id: "a", label: "A", text: "De caixa" },
      { id: "b", label: "B", text: "De competência" },
      { id: "c", label: "C", text: "Misto, conforme o órgão" },
      { id: "d", label: "D", text: "De caixa para receitas e despesas" },
      { id: "e", label: "E", text: "De competência apenas para restos a pagar" },
    ],
    correctOptionId: "b",
    explanation:
      "Pela Lei 4.320/64, a despesa orçamentária observa o regime de competência (empenho); a receita observa o regime de caixa.",
    tags: ["orçamento", "lei 4320"],
  },
];

export function getQuestions(filters: {
  concursoId?: string;
  subjectId?: string;
  limit?: number;
}) {
  const limit = filters.limit ?? 8;
  const subjectFilter =
    filters.subjectId && filters.subjectId !== "misto"
      ? (q: Question) => q.subjectId === filters.subjectId
      : () => true;

  const byConcurso = QUESTIONS.filter(
    (q) =>
      (!filters.concursoId || q.concursoId === filters.concursoId) &&
      subjectFilter(q),
  );

  if (byConcurso.length >= Math.min(4, limit)) {
    return byConcurso.slice(0, limit);
  }

  // Amplia o banco por matéria / geral para sessões de demo
  const bySubject = QUESTIONS.filter(subjectFilter);
  return bySubject.slice(0, limit);
}
