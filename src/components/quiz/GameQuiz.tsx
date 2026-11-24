import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Flame, Zap } from "lucide-react-native";
import type { Question } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { OptionList } from "@/components/quiz/OptionList";
import { SignalChip } from "@/components/ui/SignalChip";
import { colors, radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  question: Question;
  index: number;
  total: number;
  selected: string | null;
  revealed: boolean;
  streak: number;
  xp: number;
  onSelect: (id: string) => void;
  onNext: () => void;
};

export function GameQuiz({
  question,
  index,
  total,
  selected,
  revealed,
  streak,
  xp,
  onSelect,
  onNext,
}: Props) {
  const { theme } = useAppTheme();
  const correct = selected === question.correctOptionId;

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.hud, { backgroundColor: colors.surfaceDeep }]}>
        <SignalChip label="MUVO · GAME" />
        <View style={styles.hudStats}>
          <View style={styles.stat}>
            <Flame size={16} color={streak > 0 ? colors.warning : "rgba(255,255,255,0.35)"} />
            <Text style={styles.statValue}>{streak}</Text>
            <Text style={styles.statLabel}>STREAK</Text>
          </View>
          <View style={styles.stat}>
            <Zap size={16} color={colors.positive} />
            <Text style={styles.statValue}>{xp}</Text>
            <Text style={styles.statLabel}>XP</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>
              {index + 1}/{total}
            </Text>
            <Text style={styles.statLabel}>NÍVEL</Text>
          </View>
        </View>
      </View>

      <Text
        allowFontScaling
        maxFontSizeMultiplier={1.35}
        style={[
          styles.stem,
          {
            color: theme.fg,
            fontFamily: "FunnelDisplay_800ExtraBold",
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
        game
      />

      {revealed ? (
        <View
          style={[
            styles.feedback,
            {
              borderColor: correct ? theme.positive : theme.negative,
              backgroundColor: correct
                ? "rgba(25,168,85,0.1)"
                : "rgba(226,33,83,0.1)",
            },
          ]}
        >
          <Text
            style={{
              fontFamily: "FunnelDisplay_800ExtraBold",
              fontSize: 22,
              color: correct ? theme.positive : theme.negative,
            }}
          >
            {correct ? (streak >= 3 ? "Combo!" : "Acertou") : "Errou"}
          </Text>
          <Text style={{ fontFamily: "DMSans_400Regular", color: theme.muted, lineHeight: 20 }}>
            {question.explanation}
          </Text>
          <Button
            label={index + 1 >= total ? "Resultado final" : "Continuar"}
            onPress={onNext}
            style={{ marginTop: 8 }}
          />
        </View>
      ) : (
        <Text style={[styles.hint, { color: theme.muted }]}>
          Toque na alternativa — feedback imediato + streak
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: space.lg,
    paddingBottom: 48,
    gap: space.lg,
  },
  hud: {
    borderRadius: radius["2xl"],
    padding: space.md,
    gap: space.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  hudStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stat: {
    alignItems: "center",
    gap: 4,
    minWidth: 72,
  },
  statValue: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 22,
    color: "#F5F5F5",
  },
  statLabel: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 1.8,
    color: "rgba(255,255,255,0.45)",
  },
  stem: {
    fontSize: 22,
    lineHeight: 30,
    letterSpacing: -0.4,
  },
  feedback: {
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: space.md,
    gap: 10,
  },
  hint: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    textAlign: "center",
  },
});
