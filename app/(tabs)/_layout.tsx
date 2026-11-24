import { View, StyleSheet } from "react-native";
import { Tabs } from "expo-router";
import { BookOpen, ChartColumn, UserRound } from "lucide-react-native";
import { DesktopSidebar } from "@/components/layout/DesktopSidebar";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { useAppTheme } from "@/theme/ThemeContext";
import { colors } from "@/theme/tokens";

export default function TabsLayout() {
  const { theme } = useAppTheme();
  const { isDesktop } = useBreakpoint();

  return (
    <View style={[styles.root, { backgroundColor: theme.bg }]}>
      {isDesktop ? <DesktopSidebar /> : null}
      <View style={styles.main}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: isDesktop
              ? { display: "none" }
              : {
                  backgroundColor: colors.sidebar,
                  borderTopColor: "rgba(255,255,255,0.08)",
                  borderTopWidth: StyleSheet.hairlineWidth,
                  height: 64,
                  paddingBottom: 10,
                  paddingTop: 8,
                },
            tabBarActiveTintColor: "#F5F5F5",
            tabBarInactiveTintColor: "rgba(255,255,255,0.45)",
            tabBarLabelStyle: {
              fontFamily: "DMSans_700Bold",
              fontSize: 11,
            },
            sceneStyle: { backgroundColor: theme.bg },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "Concursos",
              tabBarIcon: ({ color, size }) => (
                <BookOpen color={color} size={size} />
              ),
            }}
          />
          <Tabs.Screen
            name="progresso"
            options={{
              title: "Progresso",
              tabBarIcon: ({ color, size }) => (
                <ChartColumn color={color} size={size} />
              ),
            }}
          />
          <Tabs.Screen
            name="perfil"
            options={{
              title: "Perfil",
              tabBarIcon: ({ color, size }) => (
                <UserRound color={color} size={size} />
              ),
            }}
          />
        </Tabs>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: "row",
    alignItems: "stretch",
  },
  main: {
    flex: 1,
    minWidth: 0,
  },
});
