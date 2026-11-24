import { Image, StyleSheet, type ImageStyle, type StyleProp } from "react-native";
import { useAppTheme } from "@/theme/ThemeContext";

const light = require("../../assets/brand/muvo-lockup-light.png");
const dark = require("../../assets/brand/muvo-lockup-dark.png");

type Props = {
  height?: number;
  style?: StyleProp<ImageStyle>;
  /** Force lockup for dark/light surface regardless of theme */
  onDarkSurface?: boolean;
};

export function BrandLogo({ height = 28, style, onDarkSurface }: Props) {
  const { mode } = useAppTheme();
  const useLightLogo = onDarkSurface ?? mode === "dark";
  const aspect = 4.2;
  return (
    <Image
      source={useLightLogo ? light : dark}
      style={[styles.logo, { height, width: height * aspect }, style]}
      resizeMode="contain"
      accessibilityLabel="Muvo"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    maxWidth: 160,
  },
});
