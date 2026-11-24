/** Design tokens — identidade MUVO (origem: DESIGN.md / ibank) */

export const colors = {
  bgLight: "#F3F0EF",
  bgDark: "#0D0D0D",
  fgLight: "#0D0D0D",
  fgDark: "#F5F5F5",
  cardLight: "#F7F7F7",
  cardDark: "#141414",
  mutedFgLight: "#706A67",
  mutedFgDark: "#A3A3A3",
  borderLight: "#DEDBD8",
  borderDark: "#262626",
  surfaceDeep: "#05050A",
  sidebar: "#0D0D0D",
  sidebarAccent: "#1F1F1F",
  positive: "#19A855",
  warning: "#F5C425",
  negative: "#E22153",
  score: "#7C3AED",
  destructive: "#C81D0A",
  white: "#FFFFFF",
  black: "#000000",
} as const;

export const radius = {
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  "2xl": 16,
  full: 9999,
} as const;

/** Escala rígida — evita paddings “soltos” (18, 22, 28…). */
export const space = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 40,
  "3xl": 48,
} as const;

/**
 * Margens de página / seções — uma fonte de verdade para não “esticar”
 * o ar entre blocos nem colar conteúdo nas bordas.
 */
export const layout = {
  /** Padding horizontal da página */
  pageX: { mobile: 20, desktop: 40 },
  /** Padding vertical da página */
  pageY: { mobileTop: 16, mobileBottom: 28, desktopTop: 36, desktopBottom: 48 },
  /** Espaço entre seções grandes (header → lista → blocos) */
  section: 28,
  /** Espaço interno entre itens de uma seção (cards na grade) */
  stack: 16,
  /** Gutters curtos (chips, ícone+texto) */
  inline: 8,
  /**
   * No desktop o miolo preenche a área útil (sidebar → borda direita).
   * maxWidth só limita telas ultrawide para não esticar demais a leitura.
   */
  maxWidth: 1480,
  /** Sidebar desktop — 240px expandida / 72px ícones (DESIGN MUVO) */
  sidebar: 240,
  sidebarCollapsed: 72,
} as const;

export type ThemeMode = "light" | "dark";

export function getTheme(mode: ThemeMode) {
  const dark = mode === "dark";
  return {
    mode,
    bg: dark ? colors.bgDark : colors.bgLight,
    fg: dark ? colors.fgDark : colors.fgLight,
    card: dark ? colors.cardDark : colors.cardLight,
    muted: dark ? colors.mutedFgDark : colors.mutedFgLight,
    border: dark ? colors.borderDark : colors.borderLight,
    /** Divisor interno suave (meta de cards, toolbars) */
    divider: dark ? "rgba(255,255,255,0.08)" : "rgba(13,13,13,0.08)",
    /** Borda de superfície profunda (featured / game) */
    borderSoft: dark ? "rgba(255,255,255,0.1)" : colors.borderLight,
    primary: dark ? colors.fgDark : colors.fgLight,
    primaryFg: dark ? colors.fgLight : colors.fgDark,
    surfaceDeep: colors.surfaceDeep,
    positive: colors.positive,
    warning: colors.warning,
    negative: colors.negative,
    score: colors.score,
    destructive: colors.destructive,
    sidebar: colors.sidebar,
    sidebarAccent: colors.sidebarAccent,
    overlay: dark ? "rgba(255,255,255,0.06)" : "rgba(13,13,13,0.05)",
    overlayStrong: dark ? "rgba(255,255,255,0.1)" : "rgba(13,13,13,0.08)",
  };
}

export type AppTheme = ReturnType<typeof getTheme>;
