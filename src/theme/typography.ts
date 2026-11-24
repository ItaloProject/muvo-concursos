import { Platform, type TextStyle } from "react-native";

const NBSP = "\u00A0";
const NB_HYPHEN = "\u2011";

function tidyLine(input: string, keepLastWords: number): string {
  let text = input
    .replace(/(\p{L}|\p{N})-(\p{L}|\p{N})/gu, `$1${NB_HYPHEN}$2`)
    .replace(/\s+[—–]\s+/g, `${NBSP}—${NBSP}`)
    .replace(/[^\S\n]+/g, " ")
    .trim();

  if (!text) return text;

  const words = text.split(" ");
  if (words.length <= keepLastWords) {
    return words.join(NBSP);
  }

  const head = words.slice(0, -keepLastWords).join(" ");
  const tail = words.slice(-keepLastWords).join(NBSP);
  return `${head} ${tail}`;
}

/**
 * Evita quebras feias: hífen que parte palavra, órfãs no fim da linha,
 * e espaços frágeis ao redor de travessão. Preserva quebras manuais `\n`.
 */
export function tidyText(input: string, keepLastWords = 2): string {
  return input
    .split("\n")
    .map((line) => tidyLine(line, keepLastWords))
    .join("\n");
}

/** Headline com frase final protegida (ex.: "aprenda com inteligência"). */
export function tidyHeadline(input: string): string {
  return tidyText(input, 3);
}

export const webWrapBalance: TextStyle =
  Platform.OS === "web"
    ? ({
        textWrap: "balance",
        hyphens: "none",
        overflowWrap: "normal",
        wordBreak: "normal",
      } as TextStyle)
    : {};

export const webWrapPretty: TextStyle =
  Platform.OS === "web"
    ? ({
        textWrap: "pretty",
        hyphens: "none",
        overflowWrap: "normal",
        wordBreak: "normal",
      } as TextStyle)
    : {};
