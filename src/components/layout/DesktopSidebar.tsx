import { Pressable, StyleSheet, View } from "react-native";
import { usePathname, useRouter } from "expo-router";
import {
  BookOpen,
  ChartColumn,
  PanelLeftClose,
  PanelLeftOpen,
  UserRound,
} from "lucide-react-native";
import { BrandLogo } from "@/components/BrandLogo";
import { AppText } from "@/components/ui/AppText";
import { SignalChip } from "@/components/ui/SignalChip";
import { useSidebar } from "@/theme/SidebarContext";
import { colors, layout, radius, space } from "@/theme/tokens";

const NAV = [
  {
    href: "/",
    label: "Concursos",
    icon: BookOpen,
    match: (p: string) =>
      p === "/" || p.startsWith("/concurso") || p.startsWith("/practice"),
  },
  {
    href: "/progresso",
    label: "Progresso",
    icon: ChartColumn,
    match: (p: string) => p.startsWith("/progresso"),
  },
  {
    href: "/perfil",
    label: "Perfil",
    icon: UserRound,
    match: (p: string) => p.startsWith("/perfil"),
  },
] as const;

export function DesktopSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { collapsed, toggle, width } = useSidebar();

  return (
    <View style={[styles.sidebar, { width }]}>
      <View style={styles.top}>
        <View style={[styles.brandRow, collapsed && styles.brandRowCollapsed]}>
          <View style={[styles.brand, collapsed && styles.brandCollapsed]}>
            {collapsed ? (
              <BrandLogo height={22} onDarkSurface style={styles.logoCollapsed} />
            ) : (
              <>
                <BrandLogo height={28} onDarkSurface />
                <AppText style={styles.brandSub}>CONCURSOS</AppText>
              </>
            )}
          </View>

          <Pressable
            onPress={toggle}
            accessibilityRole="button"
            accessibilityLabel={
              collapsed ? "Abrir menu lateral" : "Fechar menu lateral"
            }
            style={[styles.toggleTop, collapsed && styles.toggleTopCollapsed]}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} color="rgba(255,255,255,0.75)" />
            ) : (
              <PanelLeftClose size={18} color="rgba(255,255,255,0.75)" />
            )}
          </Pressable>
        </View>

        {!collapsed ? (
          <AppText style={styles.group}>NAVEGAÇÃO</AppText>
        ) : null}

        <View style={styles.nav}>
          {NAV.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            return (
              <Pressable
                key={item.href}
                onPress={() => router.push(item.href as "/")}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={item.label}
                style={[
                  styles.item,
                  collapsed && styles.itemCollapsed,
                  active && styles.itemActive,
                ]}
              >
                <Icon
                  size={18}
                  color={active ? "#F5F5F5" : "rgba(255,255,255,0.42)"}
                />
                {!collapsed ? (
                  <AppText
                    style={[styles.itemLabel, active && styles.itemLabelActive]}
                  >
                    {item.label}
                  </AppText>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.footer, collapsed && styles.footerCollapsed]}>
        {!collapsed ? (
          <>
            <SignalChip label="MUVO · LIVE" />
            <AppText style={styles.footerText}>EDITORIAL STUDY</AppText>
          </>
        ) : (
          <AppText style={styles.footerMark}>M</AppText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    alignSelf: "stretch",
    backgroundColor: colors.sidebar,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "rgba(255,255,255,0.08)",
    paddingTop: layout.pageY.desktopTop,
    paddingHorizontal: space.md,
    paddingBottom: layout.pageY.desktopBottom,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  top: {
    gap: 0,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: space.sm,
    marginBottom: layout.section,
  },
  brandRowCollapsed: {
    flexDirection: "column",
    alignItems: "center",
    gap: space.md,
  },
  brand: {
    gap: layout.inline,
    paddingHorizontal: space.sm,
    flex: 1,
    minWidth: 0,
  },
  brandCollapsed: {
    alignItems: "center",
    paddingHorizontal: 0,
    flex: 0,
  },
  logoCollapsed: {
    maxWidth: 40,
  },
  toggleTop: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    flexShrink: 0,
  },
  toggleTopCollapsed: {
    width: 40,
    height: 40,
  },
  brandSub: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2.2,
    color: "rgba(255,255,255,0.32)",
  },
  group: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2,
    color: "rgba(255,255,255,0.26)",
    marginBottom: space.sm,
    paddingHorizontal: 12,
  },
  nav: {
    gap: 2,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: radius.lg,
  },
  itemCollapsed: {
    justifyContent: "center",
    paddingHorizontal: 0,
  },
  itemActive: {
    backgroundColor: "rgba(255,255,255,0.09)",
  },
  itemLabel: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 13,
    color: "rgba(255,255,255,0.5)",
  },
  itemLabelActive: {
    fontFamily: "DMSans_700Bold",
    color: "#F5F5F5",
  },
  footer: {
    paddingHorizontal: space.sm,
    gap: space.md,
  },
  footerCollapsed: {
    alignItems: "center",
    paddingHorizontal: 0,
  },
  footerText: {
    fontFamily: "DMSans_800ExtraBold",
    fontSize: 10,
    letterSpacing: 2,
    color: "rgba(255,255,255,0.2)",
  },
  footerMark: {
    fontFamily: "FunnelDisplay_800ExtraBold",
    fontSize: 14,
    color: "rgba(255,255,255,0.28)",
  },
});
