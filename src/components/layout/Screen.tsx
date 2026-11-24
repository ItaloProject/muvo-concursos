import { ScrollView, StyleSheet, View, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { layout } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  children: React.ReactNode;
  scroll?: boolean;
  contentStyle?: ViewStyle;
  /** Só para páginas de leitura (perfil/guia). Home preenche 100%. */
  maxWidth?: number;
};

/** Desktop: miolo 100% da área útil — sem coluna morta à direita. */
export function Screen({
  children,
  scroll = true,
  contentStyle,
  maxWidth,
}: Props) {
  const { theme } = useAppTheme();
  const { isDesktop } = useBreakpoint();

  const pad = {
    paddingHorizontal: isDesktop ? layout.pageX.desktop : layout.pageX.mobile,
    paddingTop: isDesktop ? layout.pageY.desktopTop : layout.pageY.mobileTop,
    paddingBottom: isDesktop
      ? layout.pageY.desktopBottom
      : layout.pageY.mobileBottom,
  };

  const inner = (
    <View
      style={[
        styles.inner,
        pad,
        isDesktop && styles.innerDesktop,
        isDesktop && maxWidth != null && { maxWidth, width: "100%" },
        contentStyle,
      ]}
    >
      {children}
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: theme.bg }]}
      edges={isDesktop ? [] : ["top"]}
    >
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          style={styles.scroll}
        >
          {inner}
        </ScrollView>
      ) : (
        inner
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, width: "100%" },
  scroll: { flex: 1, width: "100%" },
  scrollContent: { flexGrow: 1, width: "100%" },
  inner: { flexGrow: 1 },
  innerDesktop: {
    width: "100%",
    maxWidth: "100%",
    alignSelf: "stretch",
  },
});
