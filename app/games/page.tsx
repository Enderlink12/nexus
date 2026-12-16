"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ALL_GAMES, NexusGame } from "../../lib/games-data";
import {
  GameRigBadge,
  RigProvider,
  RigStatusBanner,
} from "../../components/GameRigBadges";

const filters = [
  "All Games", "FPS", "Battle Royale", "Sandbox", "RPG",
  "Open World", "Sports", "Racing", "Adventure", "Simulation",
  "Party", "Horror", "Strategy", "Action",
];

export default function GamesPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Games");

  const filteredGames = useMemo(() => {
    return ALL_GAMES.filter((game) => {
      const matchesSearch = game.name.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = activeFilter === "All Games" || game.genre === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  const featuredGames = ALL_GAMES.filter((game) => game.featured);

  function renderGameCard(game: NexusGame, index: number, featured = false) {
    const content = featured ? (
      <>
        <div
          className="game-art game-art-image"
          style={{
            backgroundImage: `linear-gradient(0deg, rgba(5, 7, 8, 0.94) 0%, rgba(5, 7, 8, 0.12) 75%), url("${game.image}")`,
          }}
        >
          <span className="game-art-initials">{game.initials}</span>
          <span className="game-art-number">0{index + 1}</span>
          <span className="game-art-overlay-label">LIVE PC CHECKER</span>
        </div>
        <div className="featured-info">
          <div>
            <span>{game.genre} / {game.platform}</span>
            <h3>{game.name}</h3>
            <div style={{ marginTop: "6px" }}>
              <GameRigBadge slug={game.slug} />
            </div>
          </div>
          <span className="coming-soon">CHECK PC & SPECS <span aria-hidden="true">↗</span></span>
        </div>
      </>
    ) : (
      <>
        <div className="library-game-art">
          <span>{game.initials}</span>
          <small>{String(index + 1).padStart(2, "0")}</small>
        </div>
        <div className="library-game-info">
          <span>{game.genre}</span>
          <h3>{game.name}</h3>
          <p>{game.platform}</p>
          <div style={{ marginTop: "6px" }}>
            <GameRigBadge slug={game.slug} />
          </div>
        </div>
        <div className="game-card-status">CHECK PC & SPECS <span aria-hidden="true">↗</span></div>
      </>
    );

    const className = featured
      ? `featured-card featured-${index + 1} game-clickable`
      : "library-game-card game-clickable";

    return (
      <Link href={`/games/${game.slug}`} className={className} key={game.slug}>
        {content}
      </Link>
    );
  }

  return (
    <RigProvider>
      <main className="games-page">
        <section className="games-hero">
          <div className="games-eyebrow"><span aria-hidden="true" /> THE NEXUS GAME DATABASE</div>
          <h1>FIND YOUR<br /><span>NEXT GAME.</span></h1>
          <p>
            Explore 40 games, test your PC hardware live on every page, and see
            targeted upgrade recommendations before you play.
          </p>
          <div className="games-hero-stats">
            <div><strong>40</strong><span>LIVE GAME PROFILES</span></div>
            <div><strong>14</strong><span>GENRES</span></div>
            <div><strong>942</strong><span>BENCHMARKED PARTS</span></div>
          </div>
        </section>

        <section className="featured-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">START HERE</span>
              <h2>FEATURED GAMES<span>.</span></h2>
            </div>
            <span className="section-count">01 — 04</span>
          </div>

          <div className="featured-grid">
            {featuredGames.map((game, index) => renderGameCard(game, index, true))}
          </div>
        </section>

        <section className="game-library" id="library">
          <div className="section-heading library-heading">
            <div>
              <span className="section-kicker">THE DATABASE</span>
              <h2>GAME LIBRARY<span>.</span></h2>
              <p>Click any of the 40 games below to run an instant PC compatibility check.</p>
            </div>
            <span className="library-total">{filteredGames.length} GAMES</span>
          </div>

          <RigStatusBanner />

          <div className="game-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search all 40 games..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && <button onClick={() => setSearch("")}>CLEAR ×</button>}
          </div>

          <div className="genre-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "selected" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {filteredGames.length > 0 ? (
            <div className="game-grid">
              {filteredGames.map((game, index) => renderGameCard(game, index))}
            </div>
          ) : (
            <div className="no-games">
              <h3>NO GAMES FOUND.</h3>
              <p>Try another search or choose a different genre.</p>
              <button onClick={() => { setSearch(""); setActiveFilter("All Games"); }}>
                RESET FILTERS <span aria-hidden="true">↗</span>
              </button>
            </div>
          )}
        </section>

        <section className="games-bottom">
          <span>MORE THAN JUST A GAME LIST.</span>
          <h2>KNOW WHAT<br />YOU'RE PLAYING.</h2>
          <p>
            Every game in our library includes an instant PC compatibility benchmark,
            bottleneck analysis, and upgrade suggestions.
          </p>
          <Link href="/compatibility">OPEN FULL PC CHECKER <span aria-hidden="true">↗</span></Link>
        </section>

        <footer className="games-footer">
          <Link href="/" className="games-logo">NEXUS<span>.</span></Link>
          <p>GAMING. HARDWARE. KNOWLEDGE.</p>
          <span>© 2026 NEXUS</span>
        </footer>
      </main>
    </RigProvider>
  );
}