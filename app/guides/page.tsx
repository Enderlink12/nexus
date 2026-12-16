"use client";
import Link from "next/link";
import { ALL_GUIDES } from "../../lib/guides-data";

export default function GuidesPage() {
  return (
    <main className="games-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      

      <section className="games-hero" style={{ paddingBottom: "30px" }}>
        <div className="games-eyebrow"><span aria-hidden="true" /> NEXUS KNOWLEDGE BASE</div>
        <h1>PERFORMANCE<br /><span>GUIDES.</span></h1>
        <p>Optimize your settings, fix bottlenecks, and get the most out of your hardware.</p>
      </section>

      <section style={{ maxWidth: "800px", width: "100%", margin: "0 auto", padding: "0 24px 80px", display: "flex", flexDirection: "column", gap: "24px" }}>
        {ALL_GUIDES.map(guide => (
          <Link href={`/guides/${guide.slug}`} key={guide.slug} style={{ display: "block", textDecoration: "none", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", transition: "transform 0.2s", overflow: "hidden" }}>
            {guide.image && (
              <div style={{ width: "100%", height: "240px", backgroundImage: `url(${guide.image})`, backgroundSize: "cover", backgroundPosition: "center", borderBottom: "1px solid rgba(255,255,255,0.08)" }} />
            )}
            <div style={{ padding: "24px" }}>
              <span style={{ color: "#d9ff70", fontSize: "12px", fontWeight: "bold", letterSpacing: "1px" }}>{guide.date} / {guide.author.toUpperCase()}</span>
              <h2 style={{ color: "#f2f2e9", margin: "8px 0 12px", fontSize: "24px" }}>{guide.title}</h2>
              <p style={{ color: "#a5a69d", margin: 0, lineHeight: "1.6" }}>{guide.excerpt}</p>
              <span style={{ display: "inline-block", marginTop: "16px", color: "#f2f2e9", fontSize: "14px", fontWeight: "bold" }}>READ FULL GUIDE <span aria-hidden="true">↗</span></span>
            </div>
          </Link>
        ))}
      </section>

      <footer className="games-footer" style={{ marginTop: "auto" }}>
        <Link href="/" className="games-logo">NEXUS<span>.</span></Link>
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#a5a69d" }}>
          <Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link>
          <Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms</Link>
          <Link href="/disclosure" style={{ color: "inherit", textDecoration: "none" }}>Disclosure</Link>
        </div>
      </footer>
    </main>
  );
}