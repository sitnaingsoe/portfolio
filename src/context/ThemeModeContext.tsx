import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { PaletteMode } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { buildPortfolioTheme } from "@/theme/theme";

interface ThemeModeContextValue {
  mode: PaletteMode;
  toggleMode: () => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue>({
  mode: "dark",
  toggleMode: () => {},
});

const STORAGE_KEY = "portfolio-theme-mode";

export function useThemeMode() {
  return useContext(ThemeModeContext);
}

interface PortfolioThemeProviderProps {
  children: React.ReactNode;
  fontFamily: string;
  monoFontFamily: string;
}

export function PortfolioThemeProvider({
  children,
  fontFamily,
  monoFontFamily,
}: PortfolioThemeProviderProps) {
  const [mode, setMode] = useState<PaletteMode>("dark");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        setMode(saved);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const toggleMode = () => {
    setMode((prev) => {
      const next: PaletteMode = prev === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const theme = useMemo(
    () => buildPortfolioTheme(mode, fontFamily, monoFontFamily),
    [mode, fontFamily, monoFontFamily]
  );

  const contextValue = useMemo(() => ({ mode, toggleMode }), [mode]);

  return (
    <ThemeModeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}
