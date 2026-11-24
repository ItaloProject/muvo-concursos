import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { Question } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { OptionList } from "@/components/quiz/OptionList";
import { radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  question: Question;
  index: number;
  total: number;
  selected: string | null;
  revealed: boolean;
  onSelect: (id: string) => void;
  onConfirm: () => void;
  onNext: () => void;
};

export function StandardQuiz({
  question,
  index,
  total,
  selected,
  revealed,
  onSelect,
  onConfirm,
  onNext,
}: Props) {
  const { theme } = useAppTheme();

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.meta}>
        <Text style={[styles.kicker, { color: theme.muted }]}>
          QUESTÃO {index + 1} / {total}
        </Text>
        <ProgressBar value={(index + (revealed ? 1 : 0)) / total} />
      </View>

      <Text
        allowFontScaling
        maxFontSizeMultiplier={1.35}
        style={[
          styles.stem,
          {
            color: theme.fg,
            // @ts-expect-error RN Web
            textWrap: "pretty",
            hyphens: "none",
          },
        ]}
      >
        {question.stem}
      </Text>

      <OptionList
        options={question.options}
        selectedId={selected}
        correctId={question.correctOptionId}
        revealed={revealed}
        onSelect={onSelect}
      />

      {revealed ? (
        <View
          style={[
            styles.explain,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.explainTitle, { color: theme.fg }]}>Comentário</Text>
          <Text style={[styles.explainBody, { color: theme.muted }]}>
            {question.explanation}
          </Text>
        </View>
      ) : null}

      <View style={styles.actions}>
        {!revealed ? (
          <Button label="Confirmar resposta" onPress={onConfirm} disabled={!selected} />
        ) : (
          <Button
            label={index + 1 >= total ? "Ver resultado" : "Próxima questão"}
            onPress={onNext}
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: space.lg,
    paddingBottom: 48,
    gap: space.lg,
  },
  meta: {
    gap: space.sm,
  },
  kicker: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2,
  },
  stem: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 18,
    lineHeight: 28,
  },
  explain: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: space.md,
    gap: 8,
  },
  explainTitle: {
    fontFamily: "DMSans_700Bold",
    fontSize: 14,
  },
  explainBody: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    lineHeight: 22,
  },
  actions: {
    marginTop: space.sm,
  },
});
