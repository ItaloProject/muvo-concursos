import { StyleSheet, View } from "react-native";
import { radius } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  value: number;
  tone?: "neutral" | "positive" | "warning" | "negative";
};

export function ProgressBar({ value, tone = "neutral" }: Props) {
  const { theme } = useAppTheme();
  const pct = Math.max(0, Math.min(1, value));
  const fill =
    tone === "positive"
      ? theme.positive
      : tone === "warning"
        ? theme.warning
        : tone === "negative"
          ? theme.negative
          : theme.primary;

  return (
    <View style={[styles.track, { backgroundColor: theme.overlay }]}>
      <View
        style={[
          styles.fill,
          {
            width: `${pct * 100}%`,
            backgroundColor: fill,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 6,
    borderRadius: radius.full,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: radius.full,
  },
});
