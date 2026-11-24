import { useWindowDimensions } from "react-native";

/** Desktop shell kicks in at 900px — alinhado ao padrão MUVO (sidebar + conteúdo). */
export function useBreakpoint() {
  const { width, height } = useWindowDimensions();
  const isDesktop = width >= 900;
  /** Área útil larga o bastante para grade de 3 colunas */
  const isWide = width >= 1180;
  const isUltrawide = width >= 1600;
  return { width, height, isDesktop, isWide, isUltrawide };
}
