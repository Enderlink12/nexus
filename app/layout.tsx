import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import GlobalHeader from "./global-header";
import QuickSearch from "./quick-search";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexus-ecru-mu.vercel.app"),
  title: {
    default: "Nexus | Gaming & Technology",
    template: "%s | Nexus",
  },
  description: "Gaming, hardware and performance in one place.",
  openGraph: {
    title: "Nexus | Gaming & Technology",
    description: "Gaming, hardware and performance in one place.",
    url: "https://nexus-ecru-mu.vercel.app",
    siteName: "Nexus",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus | Gaming & Technology",
    description: "Gaming, hardware and performance in one place.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} ${rajdhani.variable}`}>
        <GlobalHeader />
        {children}
        <Analytics />
        <SpeedInsights />
        <QuickSearch />
      </body>
    </html>
  );
}