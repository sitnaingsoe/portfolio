import "@/styles/globals.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/jetbrains-mono/700.css";
import type { AppProps } from "next/app";
import { PortfolioThemeProvider } from "@/context/ThemeModeContext";

const PLUS_JAKARTA_FONT = "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif";
const JETBRAINS_MONO_FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <PortfolioThemeProvider
      fontFamily={PLUS_JAKARTA_FONT}
      monoFontFamily={JETBRAINS_MONO_FONT}
    >
      <Component {...pageProps} />
    </PortfolioThemeProvider>
  );
}
