import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { PortfolioThemeProvider } from "@/context/ThemeModeContext";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <PortfolioThemeProvider
      fontFamily={plusJakarta.style.fontFamily}
      monoFontFamily={jetbrainsMono.style.fontFamily}
    >
      <Component {...pageProps} />
    </PortfolioThemeProvider>
  );
}
