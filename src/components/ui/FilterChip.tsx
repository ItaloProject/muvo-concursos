import { Pressable, StyleSheet } from "react-native";
import { AppText } from "@/components/ui/AppText";
import { radius } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
  count?: number;
};

/** Chip de filtro — ativo sólido; inativo só tonal (sem gaiola de bordas). */
export function FilterChip({ label, active, onPress, count }: Props) {
  const { theme } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: active ? theme.primary : theme.overlay,
          opacity: pressed ? 0.88 : 1,
        },
      ]}
    >
      <AppText
        style={{
          fontFamily: "DMSans_700Bold",
          fontSize: 13,
          color: active ? theme.primaryFg : theme.muted,
        }}
      >
        {label}
        {typeof count === "number" ? (
          <AppText
            style={{
              color: active ? theme.primaryFg : theme.muted,
              fontFamily: "DMSans_700Bold",
              fontSize: 13,
            }}
          >
            {`  ${count}`}
          </AppText>
        ) : null}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minHeight: 40,
    justifyContent: "center",
  },
});
