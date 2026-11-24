import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import {
  DMSans_400Regular,
  DMSans_600SemiBold,
  DMSans_700Bold,
  DMSans_800ExtraBold,
  useFonts as useDmSans,
} from "@expo-google-fonts/dm-sans";
import {
  FunnelDisplay_700Bold,
  FunnelDisplay_800ExtraBold,
  useFonts as useFunnel,
} from "@expo-google-fonts/funnel-display";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SidebarProvider } from "@/theme/SidebarContext";
import { ThemeProvider, useAppTheme } from "@/theme/ThemeContext";

SplashScreen.preventAutoHideAsync().catch(() => undefined);

function RootNavigator() {
  const { theme, mode } = useAppTheme();

  return (
    <>
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.bg },
          headerTintColor: theme.fg,
          headerTitleStyle: {
            fontFamily: "DMSans_700Bold",
            fontSize: 16,
          },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.bg },
          animation: "fade",
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="concurso/[id]" options={{ title: "Concurso" }} />
        <Stack.Screen name="practice/mode" options={{ title: "Modo de treino" }} />
        <Stack.Screen name="practice/session" options={{ title: "Questões", headerBackVisible: true }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [dmLoaded] = useDmSans({
    DMSans_400Regular,
    DMSans_600SemiBold,
    DMSans_700Bold,
    DMSans_800ExtraBold,
  });
  const [funnelLoaded] = useFunnel({
    FunnelDisplay_700Bold,
    FunnelDisplay_800ExtraBold,
  });

  const ready = dmLoaded && funnelLoaded;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => undefined);
  }, [ready]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <SidebarProvider>
          <RootNavigator />
        </SidebarProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
