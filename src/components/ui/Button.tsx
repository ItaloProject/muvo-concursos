import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type ViewStyle,
} from "react-native";
import { radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Variant = "primary" | "outline" | "ghost" | "pill";

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
};

export function Button({
  label,
  onPress,
  variant = "primary",
  disabled,
  loading,
  style,
}: Props) {
  const { theme } = useAppTheme();
  const isPill = variant === "pill";

  const bg =
    variant === "primary"
      ? theme.primary
      : variant === "pill"
        ? "rgba(255,255,255,0.06)"
        : "transparent";

  const color =
    variant === "primary"
      ? theme.primaryFg
      : variant === "pill"
        ? "rgba(255,255,255,0.7)"
        : theme.fg;

  const borderColor =
    variant === "outline"
      ? theme.border
      : variant === "pill"
        ? "rgba(255,255,255,0.15)"
        : "transparent";

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: bg,
          borderColor,
          borderWidth: variant === "outline" || variant === "pill" ? 1 : 0,
          borderRadius: isPill ? radius.full : radius.md,
          opacity: disabled ? 0.5 : pressed ? 0.88 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={color} />
      ) : (
        <Text
          style={[
            styles.label,
            {
              color,
              fontFamily: "DMSans_700Bold",
              fontSize: isPill ? 13 : 15,
            },
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    paddingHorizontal: space.md,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    letterSpacing: -0.1,
  },
});
