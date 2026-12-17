export const instant = false;
export default async function UserProfilePage({ params }: { params: { id: string } }) {
  const { id } = await params;

  return (
    <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 24px" }}>
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "40px", borderRadius: "12px", marginBottom: "40px", display: "flex", alignItems: "center", gap: "24px" }}>
        <div style={{ width: "80px", height: "80px", background: "#d9ff70", color: "#090a08", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", fontWeight: 900 }}>
          {id.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 style={{ color: "#f2f2e9", fontSize: "32px", margin: "0 0 8px 0" }}>Builder #{id}</h1>
          <p style={{ color: "#a5a69d", margin: 0 }}>Nexus Community Member & Hardware Enthusiast</p>
        </div>
      </div>

      <h2 style={{ color: "#f2f2e9", fontSize: "22px", marginBottom: "20px" }}>Published Rigs</h2>
      <p style={{ color: "#a5a69d" }}>No custom rigs published yet. Check back soon or share your build in the Community Gallery!</p>
    </main>
  );
}