import type { Metadata } from "next";
import Link from "next/link";
import { Orbitron, Rajdhani } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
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

function GlobalHeader() {
  return (
    <header className="global-header" role="banner">
      <div className="header-container">
        <Link href="/" className="header-logo" aria-label="Nexus Home">
          NEXUS<span aria-hidden="true">.</span>
        </Link>

        <nav className="header-nav" aria-label="Main Navigation">
          <div className="nav-section">
            <span className="nav-label" aria-hidden="true">TOOLS</span>
            <div className="nav-links">
              <Link href="/builder">PC Builder</Link>
              <Link href="/compatibility">PC Checker</Link>
            </div>
          </div>
          <div className="nav-divider" aria-hidden="true" />
          <div className="nav-section">
            <span className="nav-label" aria-hidden="true">LIBRARY</span>
            <div className="nav-links">
              <Link href="/games">Benchmarks</Link>
              <Link href="/guides">Guides</Link>
            </div>
          </div>
          <div className="nav-divider" aria-hidden="true" />
          <div className="nav-section">
            <span className="nav-label" aria-hidden="true">SOCIAL</span>
            <div className="nav-links">
              <Link href="/community">Rig Gallery</Link>
            </div>
          </div>
        </nav>
        <Link href="/account" className="header-account" aria-label="My Account">
          MY ACCOUNT
        </Link>
      </div>
    </header>
  );
}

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
      </body>
    </html>
  );
}