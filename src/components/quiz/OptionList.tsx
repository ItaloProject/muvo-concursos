import { Pressable, StyleSheet, Text, View } from "react-native";
import type { QuestionOption } from "@/data/types";
import { radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  options: QuestionOption[];
  selectedId: string | null;
  correctId: string;
  revealed: boolean;
  onSelect: (id: string) => void;
  game?: boolean;
};

export function OptionList({
  options,
  selectedId,
  correctId,
  revealed,
  onSelect,
  game,
}: Props) {
  const { theme } = useAppTheme();

  return (
    <View style={styles.list}>
      {options.map((opt) => {
        const isSelected = selectedId === opt.id;
        const isCorrect = opt.id === correctId;
        let border: string = theme.border;
        let bg: string = theme.card;
        const labelColor = theme.fg;

        if (revealed) {
          if (isCorrect) {
            border = theme.positive;
            bg = "rgba(25,168,85,0.12)";
          } else if (isSelected) {
            border = theme.negative;
            bg = "rgba(226,33,83,0.1)";
          }
        } else if (isSelected) {
          border = theme.primary;
          bg = theme.overlayStrong;
        }

        return (
          <Pressable
            key={opt.id}
            onPress={() => onSelect(opt.id)}
            disabled={revealed}
            style={({ pressed }) => [
              styles.option,
              {
                borderColor: border,
                backgroundColor: bg,
                opacity: pressed && !revealed ? 0.9 : 1,
                transform: game && pressed && !revealed ? [{ scale: 0.98 }] : undefined,
              },
            ]}
          >
            <View
              style={[
                styles.badge,
                {
                  backgroundColor: revealed && isCorrect ? theme.positive : theme.overlay,
                },
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  {
                    color: revealed && isCorrect ? "#fff" : theme.fg,
                    fontFamily: "DMSans_800ExtraBold",
                  },
                ]}
              >
                {opt.label}
              </Text>
            </View>
            <Text
              style={[
                styles.text,
                { color: labelColor, fontFamily: "DMSans_400Regular" },
              ]}
            >
              {opt.text}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: space.sm,
  },
  option: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderRadius: radius.lg,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: 12,
  },
  text: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    paddingTop: 3,
  },
});
