import { useCallback, useMemo, useRef, useState } from "react";
import type { Question, QuizAnswer, QuizMode, QuizSessionResult } from "@/data/types";

export function useQuizSession(questions: Question[], mode: QuizMode) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [streak, setStreak] = useState(0);
  const [streakMax, setStreakMax] = useState(0);
  const [xp, setXp] = useState(0);
  const [finished, setFinished] = useState(false);
  const startedAt = useRef(Date.now());

  const current = questions[index];
  const total = questions.length;
  const progress = total ? (answers.length + (revealed ? 1 : 0)) / total : 0;

  const correctCount = useMemo(
    () => answers.filter((a) => a.correct).length + (revealed && selected === current?.correctOptionId ? 1 : 0),
    [answers, revealed, selected, current],
  );

  const selectOption = useCallback(
    (optionId: string) => {
      if (revealed || !current) return;
      setSelected(optionId);
      if (mode === "game") {
        // game mode auto-reveals on tap
        const correct = optionId === current.correctOptionId;
        const timeMs = Date.now() - startedAt.current;
        const nextStreak = correct ? streak + 1 : 0;
        const gained = correct ? 100 + nextStreak * 25 : 0;
        setRevealed(true);
        setStreak(nextStreak);
        setStreakMax((m) => Math.max(m, nextStreak));
        setXp((x) => x + gained);
        setAnswers((prev) => [
          ...prev,
          {
            questionId: current.id,
            selectedOptionId: optionId,
            correct,
            timeMs,
          },
        ]);
      }
    },
    [revealed, current, mode, streak],
  );

  const confirm = useCallback(() => {
    if (!current || selected == null || revealed) return;
    const correct = selected === current.correctOptionId;
    const timeMs = Date.now() - startedAt.current;
    const nextStreak = correct ? streak + 1 : 0;
    setRevealed(true);
    setStreak(nextStreak);
    setStreakMax((m) => Math.max(m, nextStreak));
    setXp((x) => x + (correct ? 80 : 0));
    setAnswers((prev) => [
      ...prev,
      {
        questionId: current.id,
        selectedOptionId: selected,
        correct,
        timeMs,
      },
    ]);
  }, [current, selected, revealed, streak]);

  const next = useCallback(() => {
    if (index >= total - 1) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setRevealed(false);
    startedAt.current = Date.now();
  }, [index, total]);

  const result: QuizSessionResult | null = finished
    ? {
        mode,
        concursoId: questions[0]?.concursoId ?? "all",
        subjectId: "misto",
        answers,
        score: answers.filter((a) => a.correct).length,
        streakMax,
        xp,
      }
    : null;

  return {
    current,
    index,
    total,
    progress,
    selected,
    revealed,
    streak,
    streakMax,
    xp,
    finished,
    correctCount,
    answers,
    result,
    selectOption,
    confirm,
    next,
  };
}
