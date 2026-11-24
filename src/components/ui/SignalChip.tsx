import { StyleSheet, Text, View } from "react-native";
import { colors } from "@/theme/tokens";

type Props = {
  label: string;
  active?: boolean;
};

export function SignalChip({ label, active = true }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.dotWrap}>
        {active ? <View style={styles.ping} /> : null}
        <View
          style={[
            styles.dot,
            { backgroundColor: active ? colors.positive : colors.mutedFgDark },
          ]}
        />
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dotWrap: {
    width: 8,
    height: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  ping: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.positive,
    opacity: 0.45,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },
  label: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 11,
    letterSpacing: 2.2,
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.55)",
  },
});
