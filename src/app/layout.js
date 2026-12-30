import { Geist, Geist_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PauseOffscreen from "@/components/pauseOffscreen";

const intertight = Inter_Tight({
  variable: "--font-intertight-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});


// FIFO Markets Root Layout
export const metadata = {
  title: "FIFO Markets | Institutional-Grade Multi-Asset Trading Platform",
  description: "Trade Forex, Precious Metals, Global Indices, Commodities with FIFO Markets. Next-generation execution engines, razor-thin spreads, and deep institutional liquidity.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${intertight.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <PauseOffscreen />
      </body>
    </html>
  );
}
