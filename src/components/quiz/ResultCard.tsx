import { StyleSheet, Text, View } from "react-native";
import type { QuizSessionResult } from "@/data/types";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  result: QuizSessionResult;
  onRetry: () => void;
  onHome: () => void;
};

export function ResultCard({ result, onRetry, onHome }: Props) {
  const { theme } = useAppTheme();
  const total = result.answers.length || 1;
  const pct = result.score / total;
  const tone = pct >= 0.7 ? "positive" : pct >= 0.4 ? "warning" : "negative";

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.kicker, { color: theme.muted }]}>RESULTADO</Text>
      <Text style={[styles.score, { color: theme.fg }]}>
        {result.score}
        <Text style={[styles.total, { color: theme.muted }]}>/{total}</Text>
      </Text>
      <ProgressBar value={pct} tone={tone} />

      <View style={styles.row}>
        <Stat label="Acerto" value={`${Math.round(pct * 100)}%`} theme={theme} />
        <Stat label="Streak" value={String(result.streakMax)} theme={theme} />
        <Stat label="XP" value={String(result.xp)} theme={theme} />
      </View>

      <View style={styles.actions}>
        <Button label="Treinar de novo" onPress={onRetry} />
        <Button label="Voltar ao início" variant="outline" onPress={onHome} />
      </View>
    </View>
  );
}

function Stat({
  label,
  value,
  theme,
}: {
  label: string;
  value: string;
  theme: ReturnType<typeof useAppTheme>["theme"];
}) {
  return (
    <View style={styles.stat}>
      <Text style={{ fontFamily: "FunnelDisplay_800ExtraBold", fontSize: 24, color: theme.fg }}>
        {value}
      </Text>
      <Text
        style={{
          fontFamily: "DMSans_800ExtraBold",
          fontSize: 10,
          letterSpacing: 1.6,
          color: theme.muted,
        }}
      >
        {label.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: space.lg,
    padding: space.lg,
    borderRadius: radius["2xl"],
    borderWidth: 1,
    gap: space.md,
  },
  kicker: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2.2,
  },
  score: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 56,
    letterSpacing: -1.5,
    lineHeight: 60,
  },
  total: {
    fontSize: 28,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: space.sm,
  },
  stat: {
    alignItems: "center",
    gap: 4,
    minWidth: 80,
  },
  actions: {
    gap: space.sm,
    marginTop: space.sm,
  },
});
