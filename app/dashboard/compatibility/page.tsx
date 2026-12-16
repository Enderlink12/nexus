import CompatibilityWidget from "../../../components/CompatibilityWidget";

export default function DashboardCompatibilityPage() {
  return (
    <main className="compat-page">
      <nav className="compat-nav">
        <a href="/" className="compat-logo">
          NEXUS<span>.</span>
        </a>
        <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
          <a href="/compare" className="compat-back">
            Compare Hardware
          </a>
          <a href="/games" className="compat-back">
            40 Games
          </a>
          <a href="/dashboard" className="compat-back">
            <span aria-hidden="true">←</span> Dashboard
          </a>
        </div>
      </nav>

      <section className="compat-content">
        <p className="compat-eyebrow">NEXUS PERFORMANCE TOOLS</p>
        <h1>
          Can your PC <span>run it?</span>
        </h1>
        <p className="compat-intro">
          Enter your CPU, GPU, RAM, storage, and OS below to test compatibility
          across 40 PC games, detect bottlenecks, and find smart upgrades.
        </p>

        <CompatibilityWidget />

        <p className="compat-catalogue-credit">
          Hardware benchmark scores powered by{" "}
          <a
            href="https://calculatebottleneck.com/dataset"
            target="_blank"
            rel="noreferrer"
          >
            CalculateBottleneck.com Hardware Reference Dataset (v2.4.0)
          </a>
          , licensed under{" "}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noreferrer"
          >
            CC BY 4.0
          </a>
          .
        </p>
      </section>
    </main>
  );
}
