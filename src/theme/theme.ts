import type { PaletteMode } from "@mui/material";
import { createTheme } from "@mui/material/styles";

export function buildPortfolioTheme(mode: PaletteMode, fontFamily: string, monoFontFamily: string) {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? "#38bdf8" : "#0284c7",
        light: isDark ? "#7dd3fc" : "#38bdf8",
        dark: isDark ? "#0284c7" : "#0369a1",
        contrastText: isDark ? "#082f49" : "#ffffff",
      },
      secondary: {
        main: isDark ? "#818cf8" : "#4f46e5",
      },
      background: {
        default: isDark ? "#090d16" : "#f8fafc",
        paper: isDark ? "#111827" : "#ffffff",
      },
      text: {
        primary: isDark ? "#f1f5f9" : "#0f172a",
        secondary: isDark ? "#94a3b8" : "#475569",
      },
      divider: isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(15, 23, 42, 0.1)",
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily,
      h1: {
        fontWeight: 800,
        letterSpacing: "-0.03em",
        lineHeight: 1.1,
      },
      h2: {
        fontWeight: 700,
        letterSpacing: "-0.025em",
        lineHeight: 1.18,
      },
      h3: {
        fontWeight: 700,
        letterSpacing: "-0.02em",
      },
      h4: {
        fontWeight: 700,
        letterSpacing: "-0.015em",
      },
      h5: {
        fontWeight: 600,
      },
      h6: {
        fontWeight: 600,
      },
      button: {
        fontWeight: 600,
        textTransform: "none",
      },
      caption: {
        fontFamily: monoFontFamily,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: "smooth",
          },
          body: {
            overflowX: "hidden",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingLeft: 18,
            paddingRight: 18,
            paddingTop: 9,
            paddingBottom: 9,
            boxShadow: "none",
            "&:hover": {
              boxShadow: "none",
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            border: isDark
              ? "1px solid rgba(148, 163, 184, 0.14)"
              : "1px solid rgba(15, 23, 42, 0.08)",
            boxShadow: isDark
              ? "0 4px 24px rgba(0, 0, 0, 0.25)"
              : "0 4px 20px rgba(15, 23, 42, 0.05)",
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 500,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
    },
  });
}
