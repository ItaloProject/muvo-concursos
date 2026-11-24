import { Text, type TextProps, type TextStyle } from "react-native";
import {
  tidyHeadline,
  tidyText,
  webWrapBalance,
  webWrapPretty,
} from "@/theme/typography";

type Tone = "raw" | "title" | "headline" | "body";

type Props = TextProps & {
  tone?: Tone;
  /** Quantas palavras finais manter juntas (títulos). */
  keepLast?: number;
};

/**
 * Texto com tipografia cuidadosa: sem órfãs, sem partir hífens,
 * wrapping balanceado na web e escala de fonte acessível.
 */
export function AppText({
  tone = "raw",
  keepLast,
  children,
  style,
  ...rest
}: Props) {
  const wrapStyle: TextStyle =
    tone === "headline" || tone === "title"
      ? webWrapBalance
      : tone === "body"
        ? webWrapPretty
        : {};

  let content = children;
  if (typeof children === "string") {
    if (tone === "headline") content = tidyHeadline(children);
    else if (tone === "title") content = tidyText(children, keepLast ?? 3);
    else if (tone === "body") content = tidyText(children, keepLast ?? 2);
  }

  return (
    <Text
      allowFontScaling
      maxFontSizeMultiplier={rest.maxFontSizeMultiplier ?? 1.35}
      style={[wrapStyle, style]}
      {...rest}
    >
      {content}
    </Text>
  );
}
