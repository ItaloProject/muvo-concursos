import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Flame, Zap } from "lucide-react-native";
import { AppText } from "@/components/ui/AppText";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SignalChip } from "@/components/ui/SignalChip";
import type { QuizMode } from "@/data/types";
import { colors, radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  mode: QuizMode;
  compact?: boolean;
};

const STANDARD_STEPS = [
  { selected: null as string | null, revealed: false, progress: 0.15 },
  { selected: "b", revealed: false, progress: 0.15 },
  { selected: "b", revealed: true, progress: 0.35 },
  { selected: "b", revealed: true, progress: 0.5 },
] as const;

const GAME_STEPS = [
  { selected: null as string | null, revealed: false, streak: 2, xp: 120 },
  { selected: "a", revealed: false, streak: 2, xp: 120 },
  { selected: "a", revealed: true, streak: 3, xp: 160 },
  { selected: "a", revealed: true, streak: 3, xp: 160 },
] as const;

const OPTIONS = [
  { id: "a", label: "A) Interpretação literal do enunciado" },
  { id: "b", label: "B) Inferência a partir do contexto" },
  { id: "c", label: "C) Exclusão por eliminação" },
] as const;

/** Mini demo animada — simula o fluxo de cada modo como um “vídeo” em loop. */
export function ModePreview({ mode, compact }: Props) {
  const { theme } = useAppTheme();
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    const id = setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, 1100);
    return () => clearInterval(id);
  }, [mode]);

  if (mode === "game") {
    const frame = GAME_STEPS[step];
    const correct = frame.revealed && frame.selected === "a";

    return (
      <View
        style={[
          styles.shell,
          styles.shellGame,
          compact && styles.shellCompact,
          { borderColor: theme.borderSoft },
        ]}
      >
        <View style={styles.gameHud}>
          <SignalChip label="MUVO · GAME" />
          <View style={styles.hudStats}>
            <View style={styles.stat}>
              <Flame
                size={14}
                color={
                  frame.streak > 0 ? colors.warning : "rgba(255,255,255,0.35)"
                }
              />
              <AppText style={styles.statValue}>{String(frame.streak)}</AppText>
              <AppText style={styles.statLabel}>STREAK</AppText>
            </View>
            <View style={styles.stat}>
              <Zap size={14} color={colors.positive} />
              <AppText style={styles.statValue}>{String(frame.xp)}</AppText>
              <AppText style={styles.statLabel}>XP</AppText>
            </View>
          </View>
        </View>

        <AppText style={[styles.stemGame, compact && styles.stemCompact]}>
          Em uma sequência lógica, o próximo termo é…
        </AppText>

        <View style={styles.options}>
          {OPTIONS.map((opt) => {
            const selected = frame.selected === opt.id;
            const isCorrect = opt.id === "a";
            let bg = "rgba(255,255,255,0.06)";
            let border = "rgba(255,255,255,0.1)";
            if (frame.revealed && isCorrect) {
              bg = "rgba(25,168,85,0.18)";
              border = colors.positive;
            } else if (selected && frame.revealed && !isCorrect) {
              bg = "rgba(226,33,83,0.18)";
              border = colors.negative;
            } else if (selected) {
              bg = "rgba(255,255,255,0.12)";
              border = "rgba(255,255,255,0.28)";
            }
            return (
              <View
                key={opt.id}
                style={[styles.opt, { backgroundColor: bg, borderColor: border }]}
              >
                <AppText style={styles.optGame}>{opt.label}</AppText>
              </View>
            );
          })}
        </View>

        {frame.revealed ? (
          <View
            style={[
              styles.feedback,
              {
                borderColor: correct ? colors.positive : colors.negative,
                backgroundColor: correct
                  ? "rgba(25,168,85,0.12)"
                  : "rgba(226,33,83,0.12)",
              },
            ]}
          >
            <AppText
              style={{
                fontFamily: "DMSans_700Bold",
                fontSize: 12,
                color: correct ? colors.positive : colors.negative,
              }}
            >
              {correct ? "+40 XP · Combo ativo" : "Streak zerado"}
            </AppText>
          </View>
        ) : (
          <AppText style={styles.hintGame}>Toque para responder</AppText>
        )}
      </View>
    );
  }

  const frame = STANDARD_STEPS[step];

  return (
    <View
      style={[
        styles.shell,
        compact && styles.shellCompact,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
        },
      ]}
    >
      <View style={styles.meta}>
        <AppText style={[styles.kicker, { color: theme.muted }]}>
          QUESTÃO 2 / 8
        </AppText>
        <ProgressBar value={frame.progress} />
      </View>

      <AppText
        style={[
          styles.stem,
          compact && styles.stemCompact,
          { color: theme.fg },
        ]}
      >
        Assinale a alternativa que melhor expressa a ideia central do texto.
      </AppText>

      <View style={styles.options}>
        {OPTIONS.map((opt) => {
          const selected = frame.selected === opt.id;
          const isCorrect = opt.id === "b";
          let bg = theme.overlay;
          let border = "transparent";
          if (frame.revealed && isCorrect) {
            bg = "rgba(25,168,85,0.12)";
            border = colors.positive;
          } else if (selected && frame.revealed && !isCorrect) {
            bg = "rgba(226,33,83,0.1)";
            border = colors.negative;
          } else if (selected) {
            bg = theme.overlayStrong;
            border = theme.fg;
          }
          return (
            <View
              key={opt.id}
              style={[
                styles.opt,
                { backgroundColor: bg, borderColor: border, borderWidth: 1 },
              ]}
            >
              <AppText style={[styles.optText, { color: theme.fg }]}>
                {opt.label}
              </AppText>
            </View>
          );
        })}
      </View>

      {frame.revealed ? (
        <View
          style={[
            styles.explain,
            { backgroundColor: theme.overlay, borderColor: theme.border },
          ]}
        >
          <AppText style={[styles.explainTitle, { color: theme.fg }]}>
            Comentário
          </AppText>
          <AppText style={[styles.explainBody, { color: theme.muted }]}>
            Confirme a resposta para ver a explicação completa da banca.
          </AppText>
        </View>
      ) : (
        <View
          style={[
            styles.confirmGhost,
            {
              backgroundColor: frame.selected ? theme.primary : theme.overlay,
            },
          ]}
        >
          <AppText
            style={{
              fontFamily: "DMSans_700Bold",
              fontSize: 13,
              color: frame.selected ? theme.primaryFg : theme.muted,
            }}
          >
            Confirmar resposta
          </AppText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius["2xl"],
    padding: space.lg,
    gap: space.md,
    overflow: "hidden",
  },
  shellGame: {
    backgroundColor: colors.surfaceDeep,
  },
  shellCompact: {
    padding: space.md,
    gap: space.sm,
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
    fontSize: 15,
    lineHeight: 22,
  },
  stemGame: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 16,
    lineHeight: 22,
    color: "#F5F5F5",
  },
  stemCompact: {
    fontSize: 14,
    lineHeight: 20,
  },
  options: {
    gap: 8,
  },
  opt: {
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
  },
  optText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    lineHeight: 18,
  },
  optGame: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    lineHeight: 18,
    color: "rgba(255,255,255,0.85)",
  },
  confirmGhost: {
    minHeight: 40,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  explain: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.lg,
    padding: space.md,
    gap: 4,
  },
  explainTitle: {
    fontFamily: "DMSans_700Bold",
    fontSize: 12,
  },
  explainBody: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    lineHeight: 18,
  },
  gameHud: {
    gap: space.md,
  },
  hudStats: {
    flexDirection: "row",
    gap: space.lg,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statValue: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 16,
    color: "#F5F5F5",
  },
  statLabel: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 9,
    letterSpacing: 1.5,
    color: "rgba(255,255,255,0.4)",
  },
  feedback: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  hintGame: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: "rgba(255,255,255,0.4)",
  },
});
