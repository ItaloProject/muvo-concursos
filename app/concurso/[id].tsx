import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppText } from "@/components/ui/AppText";
import { getConcurso } from "@/data/concursos";
import { useAppTheme } from "@/theme/ThemeContext";

/**
 * Legacy route — contests open practice mode directly.
 * Kept so old links to /concurso/:id still resolve.
 */
export default function ConcursoDetailRedirect() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const concurso = getConcurso(id);
  const { theme } = useAppTheme();
  const router = useRouter();

  useEffect(() => {
    if (!concurso) return;
    router.replace({
      pathname: "/practice/mode",
      params: { concursoId: concurso.id },
    });
  }, [concurso, router]);

  if (!concurso) {
    return (
      <View style={[styles.center, { backgroundColor: theme.bg }]}>
        <AppText style={{ color: theme.fg, fontFamily: "DMSans_700Bold" }}>
          Concurso não encontrado
        </AppText>
      </View>
    );
  }

  return <View style={[styles.center, { backgroundColor: theme.bg }]} />;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});
