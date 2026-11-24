import { Pressable, StyleSheet, View } from "react-native";
import { BrandLogo } from "@/components/BrandLogo";
import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

export default function ProfileScreen() {
  const { theme, preference, setMode } = useAppTheme();
  const { isDesktop } = useBreakpoint();

  return (
    <Screen maxWidth={640}>
      {!isDesktop ? <BrandLogo height={28} /> : null}
      <AppText
        accessibilityRole="header"
        style={[styles.title, isDesktop && styles.titleDesktop, { color: theme.fg }]}
      >
        Perfil
      </AppText>
      <AppText style={[styles.sub, { color: theme.muted }]}>
        Identidade visual MUVO — monócromo editorial, Funnel Display + DM Sans.
      </AppText>

      <View style={[styles.block, { backgroundColor: theme.overlay }]}>
        <AppText style={[styles.label, { color: theme.muted }]}>APARÊNCIA</AppText>
        <View style={styles.modes}>
          {(["dark", "light", "system"] as const).map((m) => {
            const active = preference === m;
            return (
              <Pressable
                key={m}
                onPress={() => setMode(m)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[
                  styles.modeBtn,
                  {
                    backgroundColor: active ? theme.primary : "transparent",
                  },
                ]}
              >
                <AppText
                  style={{
                    fontFamily: "DMSans_700Bold",
                    fontSize: 13,
                    color: active ? theme.primaryFg : theme.fg,
                  }}
                >
                  {m === "system" ? "Sistema" : m === "dark" ? "Escuro" : "Claro"}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 28,
    letterSpacing: -0.5,
    marginTop: space.sm,
  },
  titleDesktop: {
    fontSize: 34,
    letterSpacing: -0.7,
    marginTop: 0,
  },
  sub: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    lineHeight: 21,
    marginBottom: space.xl,
    marginTop: space.sm,
  },
  block: {
    borderRadius: radius.lg,
    padding: space.lg,
    gap: space.md,
  },
  label: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2,
  },
  modes: {
    flexDirection: "row",
    gap: space.sm,
  },
  modeBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
});
