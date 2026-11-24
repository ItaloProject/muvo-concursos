import { useEffect, useRef, useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Gamepad2,
  Info,
  Layers,
  ListChecks,
  X,
} from "lucide-react-native";
import { GuideOnboardingModal } from "@/components/GuideOnboardingModal";
import { ModePreview } from "@/components/practice/ModePreview";
import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { getConcurso } from "@/data/concursos";
import { SUBJECTS } from "@/data/subjects";
import type { QuizMode, SubjectId } from "@/data/types";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { useGuideOnboarding } from "@/hooks/useGuideOnboarding";
import { colors, layout, radius, space } from "@/theme/tokens";
import { useAppTheme } from "@/theme/ThemeContext";

const HOVER_DELAY_MS = 320;

const webTransition =
  Platform.OS === "web"
    ? ({
        transitionProperty:
          "transform, background-color, border-color, opacity",
        transitionDuration: "140ms",
        transitionTimingFunction: "ease",
        cursor: "pointer",
      } as object)
    : null;

type SubjectKey = SubjectId | "misto";

export default function ModeScreen() {
  const { concursoId } = useLocalSearchParams<{ concursoId: string }>();
  const concurso = getConcurso(concursoId);
  const { theme } = useAppTheme();
  const { isDesktop, isWide } = useBreakpoint();
  const router = useRouter();
  const [subjectId, setSubjectId] = useState<SubjectKey>("misto");
  const [hoverPreview, setHoverPreview] = useState<QuizMode | null>(null);
  const [infoPreview, setInfoPreview] = useState<QuizMode | null>(null);
  const onboarding = useGuideOnboarding(concurso?.id);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const subjects: SubjectKey[] = ["misto", ...(concurso?.subjects ?? [])];

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  const start = (mode: QuizMode) => {
    router.push({
      pathname: "/practice/session",
      params: {
        concursoId: concursoId ?? "bb-2025",
        mode,
        subjectId,
      },
    });
  };

  const onCardHoverIn = (mode: QuizMode) => {
    if (!isDesktop) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setHoverPreview(mode), HOVER_DELAY_MS);
  };

  const onCardHoverOut = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
    setHoverPreview(null);
  };

  const activePreview = isDesktop ? hoverPreview : null;

  const modeCards = (
    <View
      style={[
        styles.modes,
        isDesktop && styles.modesDesktop,
        isWide && styles.modesWideStack,
      ]}
    >
      <ModeCard
        icon={<ListChecks size={isDesktop ? 26 : 22} color={theme.fg} />}
        title="Modo padrão"
        description="Confirmação, comentário completo e ritmo de prova oficial."
        onPress={() => start("standard")}
        onHoverIn={() => onCardHoverIn("standard")}
        onHoverOut={onCardHoverOut}
        onInfoPress={isDesktop ? undefined : () => setInfoPreview("standard")}
        theme={theme}
        desktop={isDesktop}
        wide={isWide}
        previewActive={activePreview === "standard"}
      />
      <ModeCard
        icon={<Gamepad2 size={isDesktop ? 26 : 22} color="#F5F5F5" />}
        title="Modo jogo"
        description="Resposta imediata, streak, XP e feedback dinâmico."
        onPress={() => start("game")}
        onHoverIn={() => onCardHoverIn("game")}
        onHoverOut={onCardHoverOut}
        onInfoPress={isDesktop ? undefined : () => setInfoPreview("game")}
        theme={theme}
        highlight
        desktop={isDesktop}
        wide={isWide}
        previewActive={activePreview === "game"}
      />
    </View>
  );

  const previewPanel = isDesktop ? (
    <View style={[styles.previewCol, isWide && styles.previewColWide]}>
      <AppText style={[styles.label, { color: theme.muted }]}>PREVIEW</AppText>
      {activePreview ? (
        <ModePreview mode={activePreview} />
      ) : (
        <View
          style={[
            styles.previewEmpty,
            isWide && styles.previewEmptyWide,
            {
              borderColor: theme.border,
              backgroundColor: theme.card,
            },
          ]}
        >
          <AppText style={[styles.previewEmptyText, { color: theme.muted }]}>
            Passe o mouse sobre um modo e veja como ele funciona.
          </AppText>
        </View>
      )}
    </View>
  ) : null;

  return (
    <Screen maxWidth={isDesktop ? layout.maxWidth : 640}>
      {concurso ? (
        <GuideOnboardingModal
          visible={onboarding.visible}
          concursoName={concurso.name}
          onDismiss={onboarding.dismiss}
        />
      ) : null}

      <View style={isDesktop ? styles.headerDesktop : undefined}>
        <AppText
          tone="headline"
          accessibilityRole="header"
          style={[
            styles.title,
            isDesktop && styles.titleDesktop,
            { color: theme.fg },
          ]}
        >
          Como quer treinar?
        </AppText>
        <AppText
          tone="title"
          keepLast={3}
          style={[
            styles.sub,
            isDesktop && styles.subDesktop,
            { color: theme.muted },
          ]}
        >
          {concurso?.name ?? "Escolha a matéria e o formato das questões"}
        </AppText>
      </View>

      {/* —— Desktop wide: 3 colunas (matérias | modos | preview) —— */}
      {isWide ? (
        <View style={styles.wideRow}>
          <View style={styles.wideSubjects}>
            <SubjectSection
              subjects={subjects}
              subjectId={subjectId}
              onSelect={setSubjectId}
              theme={theme}
              desktop
              columns={1}
            />
          </View>
          <View style={styles.wideModes}>
            <AppText style={[styles.label, styles.labelSpaced, { color: theme.muted }]}>
              FORMATO
            </AppText>
            {modeCards}
          </View>
          {previewPanel}
        </View>
      ) : null}

      {/* —— Desktop médio: matérias em grade + modos/preview —— */}
      {isDesktop && !isWide ? (
        <View style={styles.desktopStack}>
          <SubjectSection
            subjects={subjects}
            subjectId={subjectId}
            onSelect={setSubjectId}
            theme={theme}
            desktop
            columns={3}
          />
          <View style={styles.desktopModesRow}>
            <View style={styles.desktopModesMain}>
              <AppText
                style={[styles.label, styles.labelSpaced, { color: theme.muted }]}
              >
                FORMATO
              </AppText>
              {modeCards}
            </View>
            {previewPanel}
          </View>
        </View>
      ) : null}

      {/* —— Mobile —— */}
      {!isDesktop ? (
        <View style={styles.mobileStack}>
          <SubjectSection
            subjects={subjects}
            subjectId={subjectId}
            onSelect={setSubjectId}
            theme={theme}
            columns={1}
          />
          <View style={styles.modesBlock}>
            <AppText style={[styles.label, styles.labelSpaced, { color: theme.muted }]}>
              FORMATO
            </AppText>
            {modeCards}
          </View>
        </View>
      ) : null}

      <Modal
        visible={infoPreview !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setInfoPreview(null)}
        statusBarTranslucent
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setInfoPreview(null)}
            accessibilityLabel="Fechar preview"
          />
          <View
            style={[
              styles.modalSheet,
              { backgroundColor: theme.bg, borderColor: theme.border },
            ]}
          >
            <View style={styles.modalHead}>
              <AppText style={[styles.label, { color: theme.muted }]}>
                {infoPreview === "game" ? "MODO JOGO" : "MODO PADRÃO"}
              </AppText>
              <Pressable
                onPress={() => setInfoPreview(null)}
                hitSlop={12}
                accessibilityLabel="Fechar"
                style={[styles.infoBtn, { backgroundColor: theme.overlay }]}
              >
                <X size={16} color={theme.fg} strokeWidth={2.25} />
              </Pressable>
            </View>
            {infoPreview ? <ModePreview mode={infoPreview} compact /> : null}
            <Pressable
              onPress={() => {
                const mode = infoPreview;
                setInfoPreview(null);
                if (mode) start(mode);
              }}
              style={({ pressed }) => [
                styles.modalCta,
                {
                  backgroundColor: theme.primary,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <AppText
                style={{
                  fontFamily: "DMSans_700Bold",
                  fontSize: 15,
                  color: theme.primaryFg,
                }}
              >
                Treinar neste modo
              </AppText>
            </Pressable>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

function SubjectSection({
  subjects,
  subjectId,
  onSelect,
  theme,
  desktop,
  columns,
}: {
  subjects: SubjectKey[];
  subjectId: SubjectKey;
  onSelect: (sid: SubjectKey) => void;
  theme: ReturnType<typeof useAppTheme>["theme"];
  desktop?: boolean;
  columns: 1 | 2 | 3;
}) {
  return (
    <View style={styles.subjectBlock}>
      <View style={styles.sectionHead}>
        <AppText style={[styles.label, { color: theme.muted }]}>
          FOCO DA SESSÃO
        </AppText>
        <AppText
          style={[styles.sectionHint, { color: theme.muted }]}
          numberOfLines={1}
        >
          {subjectLabel(subjectId)}
        </AppText>
      </View>

      <View
        style={[
          styles.subjectRail,
          desktop && styles.subjectRailDesktop,
          {
            borderColor: theme.border,
            backgroundColor: theme.card,
          },
        ]}
      >
        <View
          style={[
            styles.subjectGrid,
            columns === 3 && styles.subjectGrid3,
            columns === 1 && desktop && styles.subjectGridStack,
          ]}
        >
          {subjects.map((sid, index) => (
            <SubjectTile
              key={sid}
              sid={sid}
              index={index}
              active={subjectId === sid}
              onPress={() => onSelect(sid)}
              theme={theme}
              desktop={desktop}
              stacked={columns === 1}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

function subjectLabel(sid: SubjectKey) {
  if (sid === "misto") return "Todas as matérias misturadas";
  return SUBJECTS[sid].name;
}

function subjectCode(sid: SubjectKey) {
  if (sid === "misto") return "ALL";
  const map: Partial<Record<SubjectId, string>> = {
    portugues: "PT",
    raciocinio: "RL",
    informatica: "TI",
    matematica: "MT",
    atualidades: "AT",
    "direito-admin": "DA",
    "direito-const": "DC",
    contabilidade: "CT",
  };
  return map[sid] ?? SUBJECTS[sid].short.slice(0, 2).toUpperCase();
}

function SubjectTile({
  sid,
  index,
  active,
  onPress,
  theme,
  desktop,
  stacked,
}: {
  sid: SubjectKey;
  index: number;
  active: boolean;
  onPress: () => void;
  theme: ReturnType<typeof useAppTheme>["theme"];
  desktop?: boolean;
  stacked?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const title = sid === "misto" ? "Misto" : SUBJECTS[sid].name;
  const count =
    sid === "misto"
      ? "—"
      : String(SUBJECTS[sid].questionCount).padStart(2, "0");
  const code = subjectCode(sid);

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        stacked ? styles.subjectRow : styles.subjectTile,
        desktop && !stacked && styles.subjectTileDesktop,
        stacked && desktop && styles.subjectRowDesktop,
        webTransition,
        {
          backgroundColor: active
            ? theme.overlayStrong
            : hovered
              ? theme.overlay
              : "transparent",
          borderColor: active
            ? theme.fg
            : hovered
              ? theme.border
              : "transparent",
          opacity: pressed ? 0.9 : 1,
          transform: [{ scale: pressed ? 0.985 : hovered ? 1.01 : 1 }],
        },
      ]}
    >
      {stacked ? (
        <View
          style={[
            styles.subjectAccent,
            { backgroundColor: active ? theme.fg : "transparent" },
          ]}
        />
      ) : null}

      <AppText
        style={[
          stacked ? styles.subjectIndex : styles.subjectIndexTile,
          { color: active ? theme.fg : theme.muted },
        ]}
      >
        {String(index + 1).padStart(2, "0")}
      </AppText>

      <View
        style={[
          styles.subjectMonogram,
          desktop && styles.subjectMonogramDesktop,
          {
            backgroundColor: active
              ? theme.primary
              : hovered
                ? theme.overlayStrong
                : theme.overlay,
          },
        ]}
      >
        {sid === "misto" ? (
          <Layers
            size={desktop ? 18 : 16}
            color={active ? theme.primaryFg : theme.muted}
          />
        ) : (
          <AppText
            style={{
              fontFamily: "FunnelDisplay_800ExtraBold",
              fontSize: desktop ? 15 : 13,
              color: active ? theme.primaryFg : theme.fg,
              letterSpacing: 0.5,
            }}
          >
            {code}
          </AppText>
        )}
      </View>

      <View style={styles.subjectCopy}>
        <AppText
          style={[
            styles.subjectTitle,
            desktop && styles.subjectTitleDesktop,
            { color: theme.fg },
          ]}
          numberOfLines={stacked ? 1 : 2}
        >
          {title}
        </AppText>
        <AppText style={[styles.subjectMeta, { color: theme.muted }]}>
          {sid === "misto" ? "Sessão completa" : `${count} no banco`}
        </AppText>
      </View>

      <AppText
        style={[
          styles.subjectCount,
          desktop && styles.subjectCountDesktop,
          { color: active ? theme.fg : theme.muted },
        ]}
      >
        {sid === "misto" ? "∞" : count}
      </AppText>
    </Pressable>
  );
}

function ModeCard({
  icon,
  title,
  description,
  onPress,
  onHoverIn,
  onHoverOut,
  onInfoPress,
  theme,
  highlight,
  desktop,
  wide,
  previewActive,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onPress: () => void;
  onHoverIn?: () => void;
  onHoverOut?: () => void;
  onInfoPress?: () => void;
  theme: ReturnType<typeof useAppTheme>["theme"];
  highlight?: boolean;
  desktop?: boolean;
  wide?: boolean;
  previewActive?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const showHover = hovered || !!previewActive;

  const border = highlight
    ? showHover
      ? "rgba(255,255,255,0.28)"
      : theme.borderSoft
    : showHover
      ? theme.fg
      : theme.border;

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => {
        setHovered(true);
        onHoverIn?.();
      }}
      onHoverOut={() => {
        setHovered(false);
        onHoverOut?.();
      }}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.card,
        desktop && styles.cardDesktop,
        wide && styles.cardWide,
        webTransition,
        {
          backgroundColor: highlight ? colors.surfaceDeep : theme.card,
          borderColor: border,
          opacity: pressed ? 0.94 : 1,
          transform: [
            {
              translateY:
                showHover && !pressed && Platform.OS === "web" ? -2 : 0,
            },
            { scale: pressed ? 0.985 : 1 },
          ],
        },
      ]}
    >
      {showHover ? (
        <View
          pointerEvents="none"
          style={[
            styles.hoverWash,
            {
              backgroundColor: highlight
                ? "rgba(255,255,255,0.05)"
                : theme.overlay,
            },
          ]}
        />
      ) : null}

      <View style={styles.cardTop}>
        <View
          style={[
            styles.iconWrap,
            desktop && styles.iconWrapDesktop,
            {
              backgroundColor: highlight
                ? "rgba(255,255,255,0.08)"
                : theme.overlay,
            },
          ]}
        >
          {icon}
        </View>

        {onInfoPress ? (
          <Pressable
            onPress={(e) => {
              e?.stopPropagation?.();
              onInfoPress();
            }}
            hitSlop={10}
            accessibilityLabel={`Como funciona ${title}`}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.infoBtn,
              {
                backgroundColor: highlight
                  ? "rgba(255,255,255,0.1)"
                  : theme.overlayStrong,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Info
              size={16}
              color={highlight ? "rgba(255,255,255,0.75)" : theme.muted}
              strokeWidth={2.25}
            />
          </Pressable>
        ) : null}
      </View>

      <AppText
        tone="title"
        keepLast={2}
        style={{
          fontFamily: "FunnelDisplay_800ExtraBold",
          fontSize: wide ? 28 : desktop ? 24 : 20,
          lineHeight: wide ? 34 : desktop ? 30 : 26,
          letterSpacing: -0.4,
          color: highlight ? "#F5F5F5" : theme.fg,
        }}
      >
        {title}
      </AppText>
      <AppText
        tone="body"
        style={{
          fontFamily: "DMSans_400Regular",
          fontSize: desktop ? 15 : 14,
          lineHeight: desktop ? 23 : 21,
          color: highlight ? "rgba(255,255,255,0.55)" : theme.muted,
          maxWidth: wide ? 320 : undefined,
        }}
      >
        {description}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  headerDesktop: {
    maxWidth: 720,
    marginBottom: space.md,
  },
  title: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 26,
    letterSpacing: -0.4,
    lineHeight: 32,
  },
  titleDesktop: {
    fontSize: 40,
    lineHeight: 46,
    letterSpacing: -0.8,
  },
  sub: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    lineHeight: 21,
    marginTop: space.sm,
    marginBottom: space.xl,
  },
  subDesktop: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: layout.section,
  },
  wideRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: space.xl,
    width: "100%",
  },
  wideSubjects: {
    flex: 1,
    minWidth: 280,
    maxWidth: 380,
  },
  wideModes: {
    flex: 1.25,
    minWidth: 320,
    gap: space.sm,
  },
  desktopStack: {
    width: "100%",
    gap: layout.section,
  },
  desktopModesRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: space.xl,
    width: "100%",
  },
  desktopModesMain: {
    flex: 1.4,
    minWidth: 0,
    gap: space.sm,
  },
  mobileStack: {
    gap: space.xl,
  },
  previewCol: {
    flex: 1,
    minWidth: 280,
    maxWidth: 460,
    gap: space.sm,
  },
  previewColWide: {
    flex: 1.05,
    maxWidth: 480,
  },
  label: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2,
  },
  labelSpaced: {
    marginBottom: space.sm,
  },
  sectionHead: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: space.md,
    marginBottom: space.sm,
  },
  sectionHint: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    flexShrink: 1,
    textAlign: "right",
  },
  subjectBlock: {
    width: "100%",
  },
  subjectRail: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius["2xl"],
    overflow: "hidden",
  },
  subjectRailDesktop: {
    padding: space.sm,
  },
  subjectGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  subjectGrid3: {
    gap: space.sm,
  },
  subjectGridStack: {
    flexDirection: "column",
    flexWrap: "nowrap",
    gap: 0,
  },
  subjectTile: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    paddingVertical: 14,
    paddingHorizontal: space.md,
    minHeight: 64,
    borderRadius: radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
  },
  subjectTileDesktop: {
    width: "32.2%",
    flexGrow: 1,
    minWidth: 200,
    minHeight: 88,
    paddingVertical: space.md,
    paddingHorizontal: space.md,
  },
  subjectRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    paddingVertical: 14,
    paddingRight: space.md,
    paddingLeft: 0,
    minHeight: 64,
    borderRadius: 0,
    borderWidth: 0,
  },
  subjectRowDesktop: {
    minHeight: 72,
    paddingVertical: 16,
    borderRadius: radius.lg,
    marginBottom: 2,
  },
  subjectAccent: {
    width: 3,
    alignSelf: "stretch",
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
  subjectIndex: {
    fontFamily: "FunnelDisplay_700Bold",
    fontSize: 12,
    letterSpacing: 0.5,
    width: 28,
    marginLeft: space.sm,
  },
  subjectIndexTile: {
    fontFamily: "FunnelDisplay_700Bold",
    fontSize: 11,
    letterSpacing: 0.5,
    width: 24,
  },
  subjectMonogram: {
    width: 40,
    height: 40,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  subjectMonogramDesktop: {
    width: 44,
    height: 44,
  },
  subjectCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  subjectTitle: {
    fontFamily: "DMSans_700Bold",
    fontSize: 14,
    lineHeight: 20,
  },
  subjectTitleDesktop: {
    fontSize: 15,
    lineHeight: 21,
  },
  subjectMeta: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    lineHeight: 16,
  },
  subjectCount: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 16,
    letterSpacing: -0.3,
    minWidth: 28,
    textAlign: "right",
  },
  subjectCountDesktop: {
    fontSize: 18,
    minWidth: 32,
  },
  modesBlock: {
    gap: space.sm,
  },
  modes: {
    gap: space.md,
  },
  modesDesktop: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: space.lg,
  },
  modesWideStack: {
    flexDirection: "column",
    gap: space.md,
    flex: 1,
  },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius["2xl"],
    padding: space.lg,
    gap: space.sm,
    overflow: "hidden",
    position: "relative",
    minHeight: 148,
  },
  cardDesktop: {
    flex: 1,
    padding: space.xl,
    gap: space.md,
    minHeight: 220,
  },
  cardWide: {
    flex: 0,
    minHeight: 200,
    paddingVertical: space["2xl"],
    paddingHorizontal: space.xl,
  },
  hoverWash: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: space.xs,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapDesktop: {
    width: 52,
    height: 52,
  },
  infoBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  previewEmpty: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius["2xl"],
    borderStyle: "dashed",
    minHeight: 280,
    flex: 1,
    padding: space.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  previewEmptyWide: {
    minHeight: 420,
  },
  previewEmptyText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    maxWidth: 240,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(13, 13, 13, 0.55)",
    justifyContent: "flex-end",
    padding: space.md,
  },
  modalSheet: {
    borderRadius: radius["2xl"],
    borderWidth: StyleSheet.hairlineWidth,
    padding: space.lg,
    gap: space.md,
    maxHeight: "88%",
  },
  modalHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalCta: {
    minHeight: 48,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
});
