import Link from "next/link";
export default function PrivacyPage() {
  return (
    <main className="games-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      <section style={{ maxWidth: "800px", width: "100%", margin: "60px auto", padding: "0 24px", color: "#b7b8ae", lineHeight: "1.8" }}>
        <h1 style={{ color: "#f2f2e9", fontSize: "36px", marginBottom: "30px", textTransform: "uppercase" }}>Privacy Policy</h1>
        <p>At Nexus, the privacy of our visitors is of extreme importance to us. This privacy policy document outlines the types of personal information received and collected by Nexus and how it is used.</p><br/>
        <h3 style={{ color: "#f2f2e9", marginTop: "24px" }}>Log Files & Analytics</h3><p>Like many other websites, Nexus makes use of log files and analytics. The information includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamp, and pages visited to analyze trends and administer the site.</p><br/>
        <h3 style={{ color: "#f2f2e9", marginTop: "24px" }}>Cookies & Web Beacons</h3><p>Nexus uses cookies to store information about visitors preferences, record user-specific information on which pages the user accesses, and customize web page content based on visitors browser type.</p><br/>
        <h3 style={{ color: "#f2f2e9", marginTop: "24px" }}>Google AdSense & DoubleClick DART Cookie</h3><p>Google, as a third party vendor, uses cookies to serve ads on Nexus. Google's use of the DART cookie enables it to serve ads to users based on their visit to Nexus and other sites on the Internet.</p>
      </section>
      <footer className="games-footer" style={{ marginTop: "auto" }}>
        <Link href="/" className="games-logo">NEXUS<span>.</span></Link>
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#a5a69d" }}><Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link><Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms</Link><Link href="/disclosure" style={{ color: "inherit", textDecoration: "none" }}>Disclosure</Link></div>
      </footer>
    </main>
  );
}