import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CompatibilityWidget from "../../../components/CompatibilityWidget";
import { ALL_GAMES, getGameBySlug } from "../../../lib/games-data";
import { buildAmazonSearchUrl } from "../../../lib/upgrades";

export function generateStaticParams() {
  return ALL_GAMES.map((game) => ({ slug: game.slug }));
}

async function GameProfileContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const profileClass =
    game.slug === "counter-strike-2"
      ? "game-profile cs2-profile"
      : `game-profile ${game.slug}-profile`;

  const requirements = [
    {
      component: "Operating System",
      minimum: game.minimumOS,
      recommended: game.platform === "Nintendo Switch" ? "Nintendo Switch OS" : "Windows 10 / 11 (64-bit)",
    },
    {
      component: "Processor (CPU)",
      minimum: game.minimumCPU,
      recommended: game.recommendedCPU,
    },
    {
      component: "Memory (RAM)",
      minimum: `${game.minimumRamGb} GB RAM`,
      recommended: `${game.recommendedRamGb ?? game.minimumRamGb} GB RAM`,
    },
    {
      component: "Graphics (GPU)",
      minimum: game.minimumGPU,
      recommended: game.recommendedGPU,
    },
    {
      component: "Storage",
      minimum: `${game.minimumStorageGb} GB available space`,
      recommended: game.ssdRecommended
        ? `SSD with ${game.minimumStorageGb} GB+ free space`
        : `${game.minimumStorageGb} GB+ free space`,
    },
  ];

  const gearPicks = [
    {
      category: "GRAPHICS CARD",
      name: "Recommended GPU Upgrade",
      description: `Target ${game.recommendedGPU} or newer for smooth high-preset gameplay.`,
      query: game.recommendedGPU.split(" or ")[0],
    },
    {
      category: "PROCESSOR",
      name: "Recommended CPU Upgrade",
      description: `Pair your GPU with ${game.recommendedCPU.split(" or ")[0]} or better to avoid frame drops.`,
      query: game.recommendedCPU.split(" or ")[0],
    },
    {
      category: "MONITOR",
      name: game.genre === "FPS" || game.genre === "Battle Royale" ? "144Hz–240Hz Gaming Monitor" : "1440p IPS Gaming Monitor",
      description: "High refresh rates and low response times make motion noticeably clearer.",
      query: game.genre === "FPS" || game.genre === "Battle Royale" ? "240Hz gaming monitor 1ms" : "1440p 165Hz IPS gaming monitor",
    },
    {
      category: "PERIPHERALS",
      name: "Competitive Mouse & Headset",
      description: "Lightweight wireless mice and directional headsets for sharper aim and audio cues.",
      query: "lightweight wireless gaming mouse",
    },
  ];

  return (
    <main className={profileClass}>
      <header className="profile-nav">
        <a href="/" className="profile-logo">
          NEXUS<span>.</span>
        </a>
        <nav>
          <Link href="/games" className="active" aria-current="page">Games</Link>
          <Link href="/compatibility">PC Checker</Link>
          <Link href="/tools">Tools</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/community">Community</Link>
        </nav>
        <a href="/account" className="profile-account">
          MY ACCOUNT <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="profile-hero">
        <div className="profile-hero-content">
          <span className="profile-label">
            GAME DATABASE / {game.genre.toUpperCase()} / {game.platform.toUpperCase()}
          </span>
          <h1>
            {game.name}
            <span>.</span>
          </h1>
          <p>{game.tagline}</p>
          <div className="profile-tags">
            <span>{game.genre.toUpperCase()}</span>
            <span>{game.platform.toUpperCase()}</span>
            <span>{game.developer.toUpperCase()}</span>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="#live-checker" className="profile-main-button">
              CAN MY PC RUN IT? ↓
            </a>
            <a href="#requirements" className="profile-main-button" style={{ background: "transparent", color: "#f2f2e9", border: "1px solid rgba(255,255,255,0.22)" }}>
              VIEW SPECS ↓
            </a>
          </div>
        </div>

        <div
          className="profile-hero-art profile-hero-image"
          role="img"
          aria-label={`${game.name} artwork`}
          style={
            game.image
              ? {
                  backgroundImage: `linear-gradient(135deg, rgba(9,10,8,0.25), rgba(9,10,8,0.85)), url("${game.image}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        >
          {!game.image && (
            <div style={{ display: "grid", placeItems: "center", height: "100%", fontSize: "54px", fontWeight: 900, color: "#d9ff70", letterSpacing: "4px" }}>
              {game.initials}
            </div>
          )}
        </div>
      </section>

      <div className="profile-ad">
        <span>ADVERTISEMENT</span>
        <div>AD SPACE — LEADERBOARD</div>
      </div>

      {/* LIVE EMBEDDED COMPATIBILITY CHECKER */}
      <section className="profile-requirements" id="live-checker">
        <div className="profile-section-title">
          <span>01 / INSTANT PC BENCHMARK</span>
          <h2>
            CAN YOUR PC RUN {game.name}
            <span>?</span>
          </h2>
          <p>
            Test your exact CPU, GPU, RAM, and storage against {game.name} right now—no account required.
          </p>
        </div>

        <CompatibilityWidget fixedGameSlug={game.slug} compact />
      </section>

      <section className="profile-overview">
        <div className="profile-section-title">
          <span>02 / OVERVIEW</span>
          <h2>THE GAME.</h2>
        </div>
        <div className="profile-overview-text">
          <p>{game.overview}</p>
          <p>
            Use the live compatibility tool above to benchmark your rig, detect CPU or GPU bottlenecks, and see targeted hardware upgrades.
          </p>
        </div>
      </section>

      <section className="profile-requirements" id="requirements">
        <div className="profile-section-title">
          <span>03 / OFFICIAL TARGETS</span>
          <h2>
            SYSTEM REQUIREMENTS<span>.</span>
          </h2>
          <p>Compare the minimum and recommended hardware specifications.</p>
        </div>

        <div className="requirements-table">
          <div className="requirements-row requirements-header">
            <span>COMPONENT</span>
            <span>MINIMUM</span>
            <span>RECOMMENDED</span>
          </div>
          {requirements.map((item) => (
            <div className="requirements-row" key={item.component}>
              <strong>{item.component}</strong>
              <span>{item.minimum}</span>
              <span>{item.recommended}</span>
            </div>
          ))}
        </div>
        <p className="profile-note">
          {game.note}{" "}
          <a href={game.sourceUrl} target="_blank" rel="noreferrer" style={{ color: "#d9ff70", textDecoration: "underline" }}>
            Official source <span aria-hidden="true">↗</span>
          </a>
        </p>
      </section>

      <div className="profile-ad profile-ad-inline">
        <span>ADVERTISEMENT</span>
        <div>AD SPACE — RESPONSIVE BANNER</div>
      </div>

      <section className="profile-settings">
        <div className="profile-section-title">
          <span>04 / OPTIMIZATION</span>
          <h2>GET MORE FPS.</h2>
          <p>Practical performance tips for {game.name}.</p>
        </div>

        <div className="profile-info-grid">
          {game.tips.map((tip, i) => (
            <article key={i}>
              <span>0{i + 1}</span>
              <h3>{i === 0 ? "MEMORY & MULTITASKING" : i === 1 ? "STORAGE & LOADING" : "DRIVER & SETTINGS"}</h3>
              <p>{tip}</p>
              <small>NEXUS PERFORMANCE TIP</small>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-products">
        <div className="profile-section-title">
          <span>05 / HARDWARE PICKS</span>
          <h2>
            BUILD YOUR ADVANTAGE<span>.</span>
          </h2>
          <p>Recommended hardware tiers and gear for {game.name}.</p>
        </div>

        <div className="product-recommendations">
          {gearPicks.map((item) => (
            <article className="product-placeholder" key={item.category}>
              <span>{item.category}</span>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <a
                href={buildAmazonSearchUrl(item.query)}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="nexus-upgrade-link"
                style={{ marginTop: "12px" }}
              >
                Check prices on Amazon <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>

        <div className="affiliate-disclosure">
          <strong>A NOTE ABOUT AFFILIATE LINKS</strong>
          <p>
            Some product links on Nexus are affiliate links. If you purchase
            through these links, Nexus may earn a commission at no additional
            cost to you.{" "}
            <a href="/disclosure" style={{ color: "#d9ff70", textDecoration: "underline" }}>
              Read full disclosure <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>
      </section>

      <section className="profile-bottom">
        <span>EXPLORE ALL 40 GAMES</span>
        <h2>
          FIND YOUR
          <br />
          NEXT GAME.
        </h2>
        <a href="/games">BACK TO GAME LIBRARY <span aria-hidden="true">↗</span></a>
      </section>

      <footer className="profile-footer">
        <a href="/" className="profile-logo">
          NEXUS<span>.</span>
        </a>
        <span>GAMING. HARDWARE. KNOWLEDGE.</span>
        <span>© 2026 NEXUS</span>
      </footer>
    </main>
  );
}

export default function GameProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<main className="game-profile" style={{ minHeight: "100vh" }} />}>
      <GameProfileContent params={params} />
    </Suspense>
  );
}