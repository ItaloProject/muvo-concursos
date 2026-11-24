import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { GameQuiz } from "@/components/quiz/GameQuiz";
import { StandardQuiz } from "@/components/quiz/StandardQuiz";
import { ResultCard } from "@/components/quiz/ResultCard";
import { getQuestions } from "@/data/questions";
import { useQuizSession } from "@/hooks/useQuizSession";
import type { QuizMode } from "@/data/types";
import { useAppTheme } from "@/theme/ThemeContext";

export default function SessionScreen() {
  const params = useLocalSearchParams<{
    concursoId: string;
    mode: QuizMode;
    subjectId: string;
  }>();
  const mode = (params.mode ?? "standard") as QuizMode;
  const { theme } = useAppTheme();
  const router = useRouter();

  const questions = useMemo(
    () =>
      getQuestions({
        concursoId: params.concursoId,
        subjectId: params.subjectId,
        limit: 8,
      }),
    [params.concursoId, params.subjectId],
  );

  const session = useQuizSession(questions, mode);

  if (!questions.length) {
    return <View style={{ flex: 1, backgroundColor: theme.bg }} />;
  }

  if (session.finished && session.result) {
    return (
      <View style={[styles.wrap, { backgroundColor: theme.bg }]}>
        <ResultCard
          result={session.result}
          onRetry={() =>
            router.replace({
              pathname: "/practice/session",
              params: {
                concursoId: params.concursoId,
                mode,
                subjectId: params.subjectId,
              },
            })
          }
          onHome={() => router.replace("/")}
        />
      </View>
    );
  }

  if (!session.current) return null;

  return (
    <View style={[styles.wrap, { backgroundColor: theme.bg }]}>
      {mode === "game" ? (
        <GameQuiz
          question={session.current}
          index={session.index}
          total={session.total}
          selected={session.selected}
          revealed={session.revealed}
          streak={session.streak}
          xp={session.xp}
          onSelect={session.selectOption}
          onNext={session.next}
        />
      ) : (
        <StandardQuiz
          question={session.current}
          index={session.index}
          total={session.total}
          selected={session.selected}
          revealed={session.revealed}
          onSelect={session.selectOption}
          onConfirm={session.confirm}
          onNext={session.next}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
});
