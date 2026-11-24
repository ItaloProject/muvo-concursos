import { useMemo, useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Gamepad2, ListChecks, Search } from "lucide-react-native";
import { BrandLogo } from "@/components/BrandLogo";
import { ConcursoCard } from "@/components/ConcursoCard";
import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { FilterChip } from "@/components/ui/FilterChip";
import { CONCURSOS } from "@/data/concursos";
import type { Concurso } from "@/data/types";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { colors, layout, radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

type StatusFilter = "todos" | Concurso["status"];

export default function HomeScreen() {
  const { theme } = useAppTheme();
  const { isDesktop, isWide } = useBreakpoint();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("todos");

  const counts = useMemo(
    () => ({
      todos: CONCURSOS.length,
      previsto: CONCURSOS.filter((c) => c.status === "previsto").length,
      aberto: CONCURSOS.filter((c) => c.status === "aberto").length,
      encerrado: CONCURSOS.filter((c) => c.status === "encerrado").length,
    }),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONCURSOS.filter((c) => {
      if (status !== "todos" && c.status !== status) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.org.toLowerCase().includes(q) ||
        c.banca.toLowerCase().includes(q)
      );
    });
  }, [query, status]);

  const featured = filtered.find((c) => c.featured) ?? filtered[0];
  const rest = filtered.filter((c) => c.id !== featured?.id);

  const filters = (
    <View style={[styles.filters, !isDesktop && styles.filtersMobile]}>
      {(
        [
          ["todos", "Todos"],
          ["previsto", "Previstos"],
          ["aberto", "Abertos"],
          ["encerrado", "Encerrados"],
        ] as const
      ).map(([key, label]) => (
        <FilterChip
          key={key}
          label={label}
          count={counts[key]}
          active={status === key}
          onPress={() => setStatus(key)}
        />
      ))}
    </View>
  );

  const useThreeCol = isDesktop && (isWide || rest.length === 3);

  return (
    <Screen>
      <View style={[styles.header, isDesktop && styles.headerDesktop]}>
        {!isDesktop ? <BrandLogo height={28} /> : null}
        <View style={[styles.headerCopy, isDesktop && styles.headerCopyDesktop]}>
          <AppText
            tone="headline"
            accessibilityRole="header"
            style={[
              styles.headline,
              isDesktop && styles.headlineDesktop,
              { color: theme.fg },
            ]}
          >
            {isDesktop
              ? "Escolha seu concurso\ne aprenda com inteligência"
              : "Escolha seu concurso e aprenda com inteligência"}
          </AppText>
          <AppText
            tone="body"
            style={[styles.sub, isDesktop && styles.subDesktop, { color: theme.muted }]}
          >
            Guia do edital, matérias e treino em modo padrão ou jogo.
          </AppText>
        </View>
        {isDesktop ? (
          <View
            style={styles.countBlock}
            accessibilityLabel={`${filtered.length} editais`}
          >
            <AppText style={[styles.countValue, { color: theme.fg }]}>
              {String(filtered.length)}
            </AppText>
            <AppText style={[styles.countLabel, { color: theme.muted }]}>
              {filtered.length === 1 ? "EDITAL" : "EDITAIS"}
            </AppText>
          </View>
        ) : null}
      </View>

      <View style={[styles.toolbar, isDesktop && styles.toolbarDesktop]}>
        <View
          style={[
            styles.search,
            {
              backgroundColor: theme.overlay,
              borderColor: theme.border,
            },
            isDesktop && styles.searchDesktop,
          ]}
        >
          <Search size={16} color={theme.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar órgão, banca ou cargo"
            placeholderTextColor={theme.muted}
            accessibilityLabel="Buscar concursos"
            style={[styles.searchInput, { color: theme.fg }]}
          />
        </View>

        {isDesktop ? (
          filters
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScroll}
          >
            {filters}
          </ScrollView>
        )}
      </View>

      <View style={[styles.rule, { backgroundColor: theme.divider }]} />

      {featured ? (
        <View style={styles.section}>
          <SectionLabel title="Comece por aqui" theme={theme} />
          <ConcursoCard
            item={featured}
            featured
            onPress={() =>
              router.push({
                pathname: "/practice/mode",
                params: { concursoId: featured.id },
              })
            }
          />
        </View>
      ) : (
        <View
          style={[
            styles.empty,
            { backgroundColor: theme.overlay, borderColor: theme.border },
          ]}
        >
          <AppText style={{ fontFamily: "DMSans_700Bold", color: theme.fg }}>
            Nenhum edital encontrado
          </AppText>
          <AppText style={{ fontFamily: "DMSans_400Regular", color: theme.muted }}>
            Ajuste a busca ou o filtro de status.
          </AppText>
        </View>
      )}

      {rest.length > 0 ? (
        <View style={styles.section}>
          <SectionLabel
            title="Demais editais"
            meta={String(rest.length)}
            theme={theme}
          />
          <View
            style={[
              styles.grid,
              isDesktop && styles.gridDesktop,
              useThreeCol && styles.gridThree,
            ]}
          >
            {rest.map((item) => (
              <View
                key={item.id}
                style={
                  !isDesktop
                    ? styles.gridItemMobile
                    : useThreeCol
                      ? styles.gridItemThree
                      : [
                          styles.gridItemDesktop,
                          rest.length % 2 === 1 &&
                            item.id === rest[rest.length - 1]?.id &&
                            styles.gridItemDesktopLast,
                        ]
                }
              >
                <ConcursoCard
                  item={item}
                  onPress={() =>
                    router.push({
                      pathname: "/practice/mode",
                      params: { concursoId: item.id },
                    })
                  }
                />
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {isDesktop ? (
        <View style={styles.sectionLast}>
          <SectionLabel title="Como treinar" theme={theme} />
          <View style={styles.modes}>
            <ModeHint
              icon={<ListChecks size={18} color={theme.fg} />}
              title="Modo padrão"
              text="Confirmação, comentário completo e ritmo de prova."
              theme={theme}
            />
            <ModeHint
              icon={<Gamepad2 size={18} color="#F5F5F5" />}
              title="Modo jogo"
              text="Streak, XP e feedback imediato para retenção."
              dark
              theme={theme}
            />
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

function SectionLabel({
  title,
  meta,
  theme,
}: {
  title: string;
  meta?: string;
  theme: ReturnType<typeof useAppTheme>["theme"];
}) {
  return (
    <View style={styles.sectionLabel}>
      <AppText style={[styles.sectionTitle, { color: theme.muted }]}>
        {title.toUpperCase()}
      </AppText>
      {meta ? (
        <AppText style={[styles.sectionMeta, { color: theme.muted }]}>{meta}</AppText>
      ) : null}
    </View>
  );
}

function ModeHint({
  icon,
  title,
  text,
  dark,
  theme,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  dark?: boolean;
  theme: ReturnType<typeof useAppTheme>["theme"];
}) {
  return (
    <View
      style={[
        styles.modeCard,
        {
          backgroundColor: dark ? colors.surfaceDeep : theme.overlay,
          borderColor: dark ? theme.borderSoft : "transparent",
          borderWidth: dark ? StyleSheet.hairlineWidth : 0,
        },
      ]}
    >
      <View style={styles.modeHead}>
        {icon}
        <AppText
          tone="title"
          keepLast={2}
          style={{
            fontFamily: "FunnelDisplay_700Bold",
            fontSize: 17,
            color: dark ? "#F5F5F5" : theme.fg,
          }}
        >
          {title}
        </AppText>
      </View>
      <AppText
        tone="body"
        style={{
          fontFamily: "DMSans_400Regular",
          fontSize: 14,
          lineHeight: 21,
          color: dark ? "rgba(255,255,255,0.52)" : theme.muted,
        }}
      >
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: layout.inline,
    marginBottom: layout.section,
  },
  headerDesktop: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: layout.section,
    marginBottom: layout.section,
  },
  headerCopy: {
    gap: layout.inline,
  },
  headerCopyDesktop: {
    flex: 1,
    maxWidth: 720,
    minWidth: 0,
  },
  headline: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  headlineDesktop: {
    fontSize: 40,
    lineHeight: 46,
    letterSpacing: -0.9,
  },
  sub: {
    fontFamily: "DMSans_400Regular",
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 480,
  },
  subDesktop: {
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 560,
  },
  countBlock: {
    alignItems: "flex-end",
    paddingBottom: 4,
  },
  countValue: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 40,
    letterSpacing: -1.2,
    lineHeight: 42,
  },
  countLabel: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 2,
  },
  toolbar: {
    gap: layout.stack,
    marginBottom: layout.stack,
  },
  toolbarDesktop: {
    flexDirection: "row",
    alignItems: "center",
    gap: layout.stack,
    marginBottom: layout.stack,
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    minHeight: 44,
  },
  searchDesktop: {
    width: 320,
    flexGrow: 0,
    flexShrink: 0,
  },
  searchInput: {
    flex: 1,
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    paddingVertical: 10,
    ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as object) : null),
  },
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: layout.inline,
    flex: 1,
  },
  filtersMobile: {
    flexWrap: "nowrap",
    flex: 0,
  },
  filtersScroll: {
    gap: layout.inline,
    paddingRight: layout.pageX.mobile,
  },
  rule: {
    height: StyleSheet.hairlineWidth,
    width: "100%",
    marginBottom: layout.section,
  },
  section: {
    gap: layout.inline + 4,
    marginBottom: layout.section,
  },
  sectionLast: {
    gap: layout.inline + 4,
    marginBottom: 0,
  },
  sectionLabel: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2,
  },
  sectionMeta: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 15,
  },
  grid: {
    gap: layout.stack,
  },
  gridDesktop: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: layout.stack,
    width: "100%",
  },
  gridThree: {
    flexWrap: "nowrap",
  },
  gridItemMobile: {
    width: "100%",
  },
  gridItemDesktop: {
    width: "calc(50% - 8px)" as unknown as number,
    minWidth: 0,
  },
  gridItemDesktopLast: {
    width: "100%",
  },
  gridItemThree: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    minWidth: 0,
  },
  empty: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.lg,
    padding: space.lg,
    gap: 6,
    marginBottom: layout.section,
  },
  modes: {
    flexDirection: "row",
    gap: layout.stack,
  },
  modeCard: {
    flex: 1,
    borderRadius: radius.lg,
    padding: space.lg,
    gap: layout.inline,
  },
  modeHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
