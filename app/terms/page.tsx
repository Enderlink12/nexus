import Link from "next/link";
export default function TermsPage() {
  return (
    <main className="games-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      <section style={{ maxWidth: "800px", width: "100%", margin: "60px auto", padding: "0 24px", color: "#b7b8ae", lineHeight: "1.8" }}>
        <h1 style={{ color: "#f2f2e9", fontSize: "36px", marginBottom: "30px", textTransform: "uppercase" }}>Terms of Use</h1>
        <p>By accessing and using Nexus, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p><br/>
        <p>The PC compatibility checker, benchmark tools, and hardware profiles are provided for informational purposes only. While we strive to ensure the dataset is accurate and up-to-date, we cannot guarantee that a game will run exactly as predicted due to variations in drivers, thermal performance, and individual system configurations.</p><br/>
        <p>Nexus shall not be responsible or liable for the accuracy, usefulness or availability of any information transmitted or made available via the site, and shall not be responsible or liable for any errors or omissions in that information.</p>
      </section>
      <footer className="games-footer" style={{ marginTop: "auto" }}>
        <Link href="/" className="games-logo">NEXUS<span>.</span></Link>
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#a5a69d" }}><Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link><Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms</Link><Link href="/disclosure" style={{ color: "inherit", textDecoration: "none" }}>Disclosure</Link></div>
      </footer>
    </main>
  );
}