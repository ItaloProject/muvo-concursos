import { useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";
import { ArrowUpRight } from "lucide-react-native";
import type { Concurso } from "@/data/types";
import { AppText } from "@/components/ui/AppText";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { colors, radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  item: Concurso;
  onPress: () => void;
  featured?: boolean;
};

const statusLabel = {
  aberto: "Aberto",
  previsto: "Previsto",
  encerrado: "Encerrado",
} as const;

function formatVacancies(n: number) {
  return n.toLocaleString("pt-BR");
}

export function ConcursoCard({ item, onPress, featured }: Props) {
  const { theme } = useAppTheme();
  const { isDesktop } = useBreakpoint();
  const [hovered, setHovered] = useState(false);
  const isFeatured = featured ?? !!item.featured;
  const featuredDesktop = isFeatured && isDesktop;

  const statusColor =
    item.status === "aberto"
      ? theme.positive
      : item.status === "previsto"
        ? theme.warning
        : theme.muted;

  const surface = isFeatured ? colors.surfaceDeep : theme.card;
  const border = isFeatured
    ? hovered
      ? "rgba(255,255,255,0.16)"
      : theme.borderSoft
    : hovered
      ? theme.overlayStrong
      : theme.border;
  const fg = isFeatured ? colors.fgDark : theme.fg;
  const muted = isFeatured ? "rgba(255,255,255,0.58)" : theme.muted;
  const vacancies = formatVacancies(item.vacancies);

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}. ${statusLabel[item.status]}. ${item.vacancies} vagas. Remuneração ${item.salary}`}
      style={[
        styles.card,
        isFeatured && styles.cardFeatured,
        featuredDesktop && styles.cardFeaturedDesktop,
        !isFeatured && isDesktop && styles.cardDesktop,
        {
          backgroundColor: surface,
          borderColor: border,
          transform:
            hovered && Platform.OS === "web" ? [{ translateY: -1 }] : undefined,
        },
      ]}
    >
      <View style={styles.body}>
        <View style={styles.top}>
          <View style={styles.topLeft}>
            {isFeatured ? (
              <AppText style={styles.featuredStamp}>EM DESTAQUE</AppText>
            ) : null}
            <AppText
              style={[styles.org, { color: muted }]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {`${item.org} · ${item.banca}`.toUpperCase()}
            </AppText>
          </View>
          <View style={[styles.badge, { backgroundColor: theme.overlay }]}>
            <View style={[styles.dot, { backgroundColor: statusColor }]} />
            <AppText style={[styles.badgeText, { color: muted }]}>
              {statusLabel[item.status]}
            </AppText>
          </View>
        </View>

        <View style={featuredDesktop ? styles.titleRow : undefined}>
          <AppText
            tone="title"
            keepLast={3}
            accessibilityRole="header"
            style={[
              styles.title,
              isFeatured && styles.titleFeatured,
              featuredDesktop && styles.titleFeaturedDesktop,
              featuredDesktop && styles.titleFlex,
              { color: fg },
            ]}
          >
            {item.name}
          </AppText>

          {featuredDesktop ? (
            <Cta
              label="Abrir guia"
              fg={fg}
              featured
              hovered={hovered}
              theme={theme}
            />
          ) : null}
        </View>

        {isFeatured ? (
          <AppText
            tone="body"
            style={[
              styles.blurb,
              featuredDesktop && styles.blurbDesktop,
              { color: muted },
            ]}
            numberOfLines={2}
          >
            {item.guide.overview}
          </AppText>
        ) : null}
      </View>

      {featuredDesktop ? (
        <View style={[styles.facts, { borderTopColor: theme.divider }]}>
          <Fact value={vacancies} unit="vagas" color={fg} muted={muted} />
          <View style={[styles.factDot, { backgroundColor: muted }]} />
          <Fact value={item.salary} unit="remuneração" color={fg} muted={muted} />
          <View style={[styles.factDot, { backgroundColor: muted }]} />
          <Fact value={String(item.year)} unit="edital" color={fg} muted={muted} />
        </View>
      ) : (
        <View style={[styles.meta, { borderTopColor: theme.divider }]}>
          <Meta label="Vagas" value={vacancies} color={fg} muted={muted} />
          <Meta label="Remuneração" value={item.salary} color={fg} muted={muted} />
          <Cta
            label={isFeatured ? "Abrir guia" : "Guia"}
            fg={fg}
            featured={isFeatured}
            hovered={hovered}
            theme={theme}
            style={styles.ctaTrailing}
          />
        </View>
      )}
    </Pressable>
  );
}

function Cta({
  label,
  fg,
  featured,
  hovered,
  theme,
  style,
}: {
  label: string;
  fg: string;
  featured?: boolean;
  hovered: boolean;
  theme: ReturnType<typeof useAppTheme>["theme"];
  style?: object;
}) {
  return (
    <View
      style={[
        styles.cta,
        featured && styles.ctaFeatured,
        {
          backgroundColor: featured
            ? hovered
              ? "rgba(255,255,255,0.16)"
              : "rgba(255,255,255,0.1)"
            : hovered
              ? theme.overlayStrong
              : theme.overlay,
        },
        style,
      ]}
    >
      <AppText style={[styles.ctaText, { color: fg }]}>{label}</AppText>
      <ArrowUpRight size={15} color={fg} />
    </View>
  );
}

function Fact({
  value,
  unit,
  color,
  muted,
}: {
  value: string;
  unit: string;
  color: string;
  muted: string;
}) {
  return (
    <View style={styles.fact}>
      <AppText
        tone="title"
        keepLast={2}
        style={[styles.factValue, { color }]}
        numberOfLines={1}
      >
        {value}
      </AppText>
      <AppText style={[styles.factUnit, { color: muted }]}>{unit}</AppText>
    </View>
  );
}

function Meta({
  label,
  value,
  color,
  muted,
}: {
  label: string;
  value: string;
  color: string;
  muted: string;
}) {
  return (
    <View style={styles.metaItem}>
      <AppText style={[styles.metaLabel, { color: muted }]}>
        {label.toUpperCase()}
      </AppText>
      <AppText
        tone="title"
        keepLast={2}
        style={[styles.metaValue, { color }]}
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.lg,
    padding: space.md,
    gap: space.md,
    overflow: "hidden",
    ...Platform.select({
      web: {
        transitionProperty: "transform, border-color",
        transitionDuration: "150ms",
      } as object,
      default: {},
    }),
  },
  cardDesktop: {
    padding: space.lg,
    gap: space.md,
    flex: 1,
  },
  cardFeatured: {
    padding: space.lg,
    gap: space.md,
    borderRadius: radius.xl,
  },
  cardFeaturedDesktop: {
    paddingVertical: space.lg,
    paddingHorizontal: space.xl,
    gap: space.md,
  },
  body: {
    gap: space.sm,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: space.sm,
  },
  topLeft: {
    flex: 1,
    gap: 6,
    minWidth: 0,
  },
  featuredStamp: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2.2,
    color: "rgba(255,255,255,0.45)",
  },
  org: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 1.5,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.full,
    flexShrink: 0,
  },
  badgeText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 11,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 99,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.lg,
  },
  title: {
    fontFamily: "FunnelDisplay_700Bold",
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.3,
  },
  titleFeatured: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.55,
  },
  titleFeaturedDesktop: {
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.6,
  },
  titleFlex: {
    flex: 1,
    minWidth: 0,
  },
  blurb: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    lineHeight: 22,
  },
  blurbDesktop: {
    maxWidth: 720,
    fontSize: 15,
    lineHeight: 23,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    paddingTop: space.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  facts: {
    flexDirection: "row",
    alignItems: "baseline",
    flexWrap: "wrap",
    columnGap: space.lg,
    rowGap: space.sm,
    paddingTop: space.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  fact: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },
  factValue: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 20,
    letterSpacing: -0.35,
  },
  factUnit: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
  },
  factDot: {
    width: 4,
    height: 4,
    borderRadius: 99,
    alignSelf: "center",
    opacity: 0.45,
  },
  metaItem: {
    minWidth: 0,
  },
  metaLabel: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 1.4,
  },
  metaValue: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 18,
    marginTop: 2,
    letterSpacing: -0.3,
  },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: radius.md,
    flexShrink: 0,
  },
  ctaFeatured: {
    minHeight: 44,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  ctaTrailing: {
    marginLeft: "auto",
  },
  ctaText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 13,
  },
});
