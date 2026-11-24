import { StyleSheet, View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { QUESTIONS } from "@/data/questions";
import { SUBJECTS } from "@/data/subjects";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

export default function ProgressScreen() {
  const { theme } = useAppTheme();
  const { isDesktop } = useBreakpoint();
  const bySubject = Object.values(SUBJECTS)
    .map((s) => {
      const count = QUESTIONS.filter((q) => q.subjectId === s.id).length;
      return {
        ...s,
        available: count,
        done: Math.min(count, Math.floor(count * 0.35)),
      };
    })
    .filter((s) => s.available > 0);

  return (
    <Screen>
      <AppText
        accessibilityRole="header"
        style={[styles.title, isDesktop && styles.titleDesktop, { color: theme.fg }]}
      >
        Progresso
      </AppText>
      <AppText style={[styles.sub, { color: theme.muted }]}>
        Acompanhe o ritmo por matéria. Dados locais de demonstração nesta versão.
      </AppText>

      <View style={[styles.list, isDesktop && styles.listDesktop]}>
        {bySubject.map((s) => {
          const pct = s.available ? s.done / s.available : 0;
          return (
            <View
              key={s.id}
              style={[
                styles.card,
                isDesktop && styles.cardDesktop,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <View style={styles.row}>
                <AppText tone="title" keepLast={2} style={[styles.name, { color: theme.fg }]}>
                  {s.name}
                </AppText>
                <AppText
                  style={{
                    fontFamily: "FunnelDisplay_800ExtraBold",
                    fontSize: 18,
                    color: theme.fg,
                  }}
                >
                  {`${Math.round(pct * 100)}%`}
                </AppText>
              </View>
              <ProgressBar value={pct} tone={pct >= 0.7 ? "positive" : "neutral"} />
              <AppText
                style={{
                  fontFamily: "DMSans_400Regular",
                  fontSize: 12,
                  color: theme.muted,
                }}
              >
                {`${s.done} de ${s.available} questões no banco local`}
              </AppText>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 28,
    letterSpacing: -0.5,
  },
  titleDesktop: {
    fontSize: 34,
    letterSpacing: -0.7,
  },
  sub: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    lineHeight: 21,
    marginBottom: space.xl,
    marginTop: space.sm,
    maxWidth: 480,
  },
  list: { gap: space.md },
  listDesktop: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: space.md,
  },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.lg,
    padding: space.lg,
    gap: 10,
  },
  cardDesktop: {
    width: "48.5%",
    flexGrow: 1,
    maxWidth: "49%",
    minWidth: 280,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: space.sm,
  },
  name: {
    fontFamily: "DMSans_700Bold",
    fontSize: 15,
    flex: 1,
  },
});
