import Link from "next/link";
export default function ToolsPage() {
  return (
    <main className="games-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      <section style={{ maxWidth: "800px", width: "100%", margin: "60px auto", padding: "0 24px", color: "#b7b8ae", lineHeight: "1.8" }}>
        <h1 style={{ color: "#f2f2e9", fontSize: "36px", marginBottom: "30px", textTransform: "uppercase" }}>Nexus Tools</h1>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          <Link href="/compatibility" style={{ padding: "24px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", textDecoration: "none" }}><h3 style={{ margin: "0 0 8px", color: "#d9ff70", fontSize: "20px" }}>PC Compatibility Checker <span aria-hidden="true">↗</span></h3><p style={{ margin: 0, color: "#a5a69d", fontSize: "14px" }}>Test your rig against 40 games and find smart upgrades.</p></Link>
          <Link href="/compare" style={{ padding: "24px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", textDecoration: "none" }}><h3 style={{ margin: "0 0 8px", color: "#d9ff70", fontSize: "20px" }}>Head-to-Head Compare <span aria-hidden="true">↗</span></h3><p style={{ margin: 0, color: "#a5a69d", fontSize: "14px" }}>Compare CPU and GPU benchmarks side by side.</p></Link>
          <Link href="/builder" style={{ padding: "24px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", textDecoration: "none" }}><h3 style={{ margin: "0 0 8px", color: "#d9ff70", fontSize: "20px" }}>PC Build Planner <span aria-hidden="true">↗</span></h3><p style={{ margin: 0, color: "#a5a69d", fontSize: "14px" }}>Draft a custom PC, check balance, and shop parts.</p></Link>
        </div>
      </section>
      <footer className="games-footer" style={{ marginTop: "auto" }}>
        <Link href="/" className="games-logo">NEXUS<span>.</span></Link>
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#a5a69d" }}><Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link><Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms</Link><Link href="/disclosure" style={{ color: "inherit", textDecoration: "none" }}>Disclosure</Link></div>
      </footer>
    </main>
  );
}