import { Modal, Pressable, StyleSheet, View } from "react-native";
import { X } from "lucide-react-native";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  visible: boolean;
  concursoName: string;
  onDismiss: () => void;
};

const STEPS = [
  {
    title: "Etapas do concurso",
    body: "Veja a sequência típica da seleção — da prova objetiva até a posse.",
  },
  {
    title: "Dicas do guia",
    body: "Prioridades de estudo e armadilhas da banca para esse edital.",
  },
  {
    title: "Praticar questões",
    body: "Escolha o modo padrão ou o modo jogo e treine as matérias do guia.",
  },
] as const;

export function GuideOnboardingModal({
  visible,
  concursoName,
  onDismiss,
}: Props) {
  const { theme } = useAppTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onDismiss}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <Pressable
          accessibilityLabel="Fechar introdução"
          accessibilityRole="button"
          style={StyleSheet.absoluteFill}
          onPress={onDismiss}
        />

        <View
          accessibilityRole="dialog"
          accessibilityViewIsModal
          style={[
            styles.dialog,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.header}>
            <AppText style={[styles.kicker, { color: theme.muted }]}>
              COMO USAR ESTE GUIA
            </AppText>
            <Pressable
              accessibilityLabel="Fechar"
              accessibilityRole="button"
              hitSlop={12}
              onPress={onDismiss}
              style={({ pressed }) => [
                styles.close,
                {
                  backgroundColor: theme.overlay,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <X size={16} color={theme.fg} strokeWidth={2.25} />
            </Pressable>
          </View>

          <AppText
            tone="headline"
            accessibilityRole="header"
            style={[styles.title, { color: theme.fg }]}
          >
            {`Bem-vindo ao guia de ${concursoName}`}
          </AppText>

          <AppText tone="body" style={[styles.lead, { color: theme.muted }]}>
            Em poucos minutos você entende as etapas, as dicas e como treinar
            questões para este concurso.
          </AppText>

          <View style={styles.steps}>
            {STEPS.map((step, index) => (
              <View key={step.title} style={styles.stepRow}>
                <View
                  style={[
                    styles.stepIndex,
                    { backgroundColor: theme.overlay },
                  ]}
                >
                  <AppText
                    style={{
                      fontFamily: "FunnelDisplay_800ExtraBold",
                      fontSize: 14,
                      color: theme.fg,
                    }}
                  >
                    {String(index + 1)}
                  </AppText>
                </View>
                <View style={styles.stepCopy}>
                  <AppText
                    style={[styles.stepTitle, { color: theme.fg }]}
                  >
                    {step.title}
                  </AppText>
                  <AppText
                    tone="body"
                    style={[styles.stepBody, { color: theme.muted }]}
                  >
                    {step.body}
                  </AppText>
                </View>
              </View>
            ))}
          </View>

          <Button label="Entendi, vamos lá" onPress={onDismiss} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(13, 13, 13, 0.55)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: space.lg,
  },
  dialog: {
    width: "100%",
    maxWidth: 440,
    borderRadius: radius["2xl"],
    borderWidth: StyleSheet.hairlineWidth,
    padding: space.lg,
    gap: space.md,
    zIndex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  kicker: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2,
  },
  close: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.4,
  },
  lead: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    lineHeight: 22,
  },
  steps: {
    gap: space.md,
    marginVertical: space.xs,
  },
  stepRow: {
    flexDirection: "row",
    gap: space.md,
    alignItems: "flex-start",
  },
  stepIndex: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  stepCopy: {
    flex: 1,
    gap: 2,
  },
  stepTitle: {
    fontFamily: "DMSans_700Bold",
    fontSize: 14,
    lineHeight: 20,
  },
  stepBody: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    lineHeight: 20,
  },
});
