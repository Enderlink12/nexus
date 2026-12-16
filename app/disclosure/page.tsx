import Link from "next/link";
export default function DisclosurePage() {
  return (
    <main className="games-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      <section style={{ maxWidth: "800px", width: "100%", margin: "60px auto", padding: "0 24px", color: "#b7b8ae", lineHeight: "1.8" }}>
        <h1 style={{ color: "#f2f2e9", fontSize: "36px", marginBottom: "30px", textTransform: "uppercase" }}>Affiliate Disclosure</h1>
        <p>Nexus is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.</p><br/>
        <p>As an Amazon Associate, Nexus earns from qualifying purchases. This means that if you click on a product link and purchase an item, we may receive a small commission at no extra cost to you. These commissions help support the site and keep our tools free to use.</p><br/>
        <p>All hardware upgrade recommendations are algorithmically generated based on benchmark scores and system balance, independent of affiliate payout rates.</p>
      </section>
      <footer className="games-footer" style={{ marginTop: "auto" }}>
        <Link href="/" className="games-logo">NEXUS<span>.</span></Link>
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#a5a69d" }}><Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link><Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms</Link><Link href="/disclosure" style={{ color: "inherit", textDecoration: "none" }}>Disclosure</Link></div>
      </footer>
    </main>
  );
}