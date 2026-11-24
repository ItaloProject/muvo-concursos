import React, { createContext, useContext, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import { getTheme, type AppTheme, type ThemeMode } from "./tokens";

type ThemeContextValue = {
  theme: AppTheme;
  mode: ThemeMode;
  setMode: (mode: ThemeMode | "system") => void;
  preference: ThemeMode | "system";
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [preference, setPreference] = useState<ThemeMode | "system">("dark");

  const mode: ThemeMode =
    preference === "system" ? (system === "light" ? "light" : "dark") : preference;

  const value = useMemo(
    () => ({
      theme: getTheme(mode),
      mode,
      preference,
      setMode: setPreference,
    }),
    [mode, preference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useAppTheme must be used within ThemeProvider");
  return ctx;
}
