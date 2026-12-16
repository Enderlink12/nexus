export const metadata = {
  title: "Daily PC Hardware Deals | Nexus",
  description: "The best daily discounts on GPUs, CPUs, monitors, and SSDs.",
};

export default function DealsHub() {
  return (
    <main style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px" }}>
      <h1 style={{ fontSize: "48px", fontWeight: 900, color: "#f2f2e9", marginBottom: "16px" }}>DAILY DEALS</h1>
      <p style={{ color: "#a5a69d", fontSize: "18px", marginBottom: "40px" }}>Curated hardware discounts updating every 24 hours.</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
        {/* Placeholder for Deal Cards */}
        <div style={{ background: "rgba(255,255,255,0.03)", padding: "24px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.05)" }}>
          <span style={{ background: "#d9ff70", color: "#090a08", padding: "4px 8px", fontSize: "12px", fontWeight: "bold", borderRadius: "4px" }}>-22% OFF</span>
          <h3 style={{ color: "#f2f2e9", marginTop: "16px", marginBottom: "8px" }}>AMD Ryzen 7 7800X3D</h3>
          <p style={{ color: "#a5a69d", marginBottom: "16px" }}>The undisputed king of gaming CPUs drops to its lowest price this month.</p>
          <a href="#" style={{ display: "block", textAlign: "center", background: "#f2f2e9", color: "#090a08", padding: "12px", textDecoration: "none", fontWeight: "bold", borderRadius: "4px" }}>Check Price on Amazon</a>
        </div>
      </div>
    </main>
  );
}