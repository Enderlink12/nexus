"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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

type SortOption = "featured" | "az" | "za";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "FEATURED FIRST" },
  { value: "az", label: "A–Z" },
  { value: "za", label: "Z–A" },
];

const featuredGames = ALL_GAMES.filter((game) => game.featured);

const genreCounts = ALL_GAMES.reduce<Record<string, number>>((counts, game) => {
  counts[game.genre] = (counts[game.genre] ?? 0) + 1;
  return counts;
}, {});

const totalGenres = Object.keys(genreCounts).length;

const overlayTextShadow = { textShadow: "0 2px 10px rgba(0, 0, 0, 0.9)" };

export default function GamesPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Games");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (
        event.key === "/" &&
        !isTyping &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const normalizedSearch = search.trim().toLowerCase();

  const filteredGames = useMemo(() => {
    const matches = ALL_GAMES.filter((game) => {
      const matchesSearch =
        !normalizedSearch ||
        game.name.toLowerCase().includes(normalizedSearch) ||
        game.genre.toLowerCase().includes(normalizedSearch) ||
        game.platform.toLowerCase().includes(normalizedSearch) ||
        game.initials.toLowerCase().includes(normalizedSearch);

      const matchesFilter =
        activeFilter === "All Games" || game.genre === activeFilter;

      return matchesSearch && matchesFilter;
    });

    if (sortBy === "az") {
      return [...matches].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortBy === "za") {
      return [...matches].sort((a, b) => b.name.localeCompare(a.name));
    }

    return [...matches].sort(
      (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    );
  }, [normalizedSearch, activeFilter, sortBy]);

  const hasActiveControls =
    normalizedSearch.length > 0 ||
    activeFilter !== "All Games" ||
    sortBy !== "featured";

  function resetControls() {
    setSearch("");
    setActiveFilter("All Games");
    setSortBy("featured");
  }

  function renderGameCard(game: NexusGame, index: number, featured = false) {
    const displayNumber = String(index + 1).padStart(2, "0");

    const content = featured ? (
      <>
        <div
          className="game-art game-art-image"
          style={
            game.image
              ? {
                  backgroundImage: `linear-gradient(0deg, rgba(5, 7, 8, 0.96) 0%, rgba(5, 7, 8, 0.56) 46%, rgba(5, 7, 8, 0.34) 100%), url("${game.image}")`,
                }
              : undefined
          }
        >
          <span className="game-art-initials" style={overlayTextShadow}>
            {game.initials}
          </span>
          <span className="game-art-number" style={overlayTextShadow}>
            {displayNumber}
          </span>
          <span className="game-art-overlay-label" style={overlayTextShadow}>
            LIVE PC CHECKER
          </span>
        </div>
        <div className="featured-info">
          <div>
            <span>{game.genre} / {game.platform}</span>
            <h3>{game.name}</h3>
            <div style={{ marginTop: "6px" }}>
              <GameRigBadge slug={game.slug} />
            </div>
          </div>
          <span className="coming-soon">
            CHECK PC &amp; SPECS <span aria-hidden="true">↗</span>
          </span>
        </div>
      </>
    ) : (
      <>
        <div
          className="library-game-art"
          style={
            game.image
              ? {
                  backgroundImage: `linear-gradient(0deg, rgba(5, 7, 8, 0.92) 0%, rgba(5, 7, 8, 0.45) 55%, rgba(5, 7, 8, 0.25) 100%), url("${game.image}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        >
          <span style={overlayTextShadow}>{game.initials}</span>
          <small style={overlayTextShadow}>{displayNumber}</small>
        </div>
        <div className="library-game-info">
          <span>{game.genre}</span>
          <h3>{game.name}</h3>
          <p>{game.platform}</p>
          <div style={{ marginTop: "6px" }}>
            <GameRigBadge slug={game.slug} />
          </div>
        </div>
        <div className="game-card-status">
          CHECK PC &amp; SPECS <span aria-hidden="true">↗</span>
        </div>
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
          <div className="games-eyebrow">
            <span aria-hidden="true" /> THE NEXUS GAME DATABASE
          </div>
          <h1>FIND YOUR<br /><span>NEXT GAME.</span></h1>
          <p>
            Explore {ALL_GAMES.length} games, check your PC benchmarks live on
            every page, and see targeted upgrade recommendations before you play.
          </p>
          <div className="games-hero-stats">
            <div>
              <strong>{ALL_GAMES.length}</strong>
              <span>LIVE GAME PROFILES</span>
            </div>
            <div>
              <strong>{totalGenres}</strong>
              <span>GENRES</span>
            </div>
            <div>
              <strong>942</strong>
              <span>BENCHMARKED PARTS</span>
            </div>
          </div>
          <a
            href="#library"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              marginTop: "24px",
              paddingBottom: "6px",
              borderBottom: "1px solid #bef264",
              color: "#bef264",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textDecoration: "none",
            }}
          >
            BROWSE ALL {ALL_GAMES.length} GAMES <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="featured-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">START HERE</span>
              <h2>FEATURED GAMES<span>.</span></h2>
            </div>
            <span className="section-count">
              01 — {String(featuredGames.length).padStart(2, "0")}
            </span>
          </div>

          <div className="featured-grid">
            {featuredGames.map((game, index) => renderGameCard(game, index, true))}
          </div>
        </section>

        <section
          className="game-library"
          id="library"
          style={{ scrollMarginTop: "96px" }}
        >
          <div className="section-heading library-heading">
            <div>
              <span className="section-kicker">THE DATABASE · BENCHMARKS</span>
              <h2>GAME LIBRARY<span>.</span></h2>
              <p>
                Click any of the {ALL_GAMES.length} games below to run an instant
                PC compatibility check.
              </p>
            </div>
            <span className="library-total" aria-live="polite">
              {filteredGames.length} OF {ALL_GAMES.length} GAMES
            </span>
          </div>

          <RigStatusBanner />

          <div className="game-search">
            <span aria-hidden="true">⌕</span>
            <input
              ref={searchInputRef}
              type="search"
              placeholder={`Search ${ALL_GAMES.length} games, genres, or platforms... (press /)`}
              aria-label="Search games by name, genre, or platform"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setSearch("");
                }
              }}
            />
            {search && (
              <button type="button" onClick={() => setSearch("")}>
                CLEAR ×
              </button>
            )}
          </div>

          <div
            className="genre-filters"
            role="group"
            aria-label="Filter games by genre"
          >
            {filters.map((filter) => {
              const isSelected = activeFilter === filter;
              const count =
                filter === "All Games"
                  ? ALL_GAMES.length
                  : genreCounts[filter] ?? 0;

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  className={isSelected ? "selected" : ""}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                  <span
                    style={{
                      marginLeft: "6px",
                      opacity: isSelected ? 0.8 : 0.72,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              marginTop: "16px",
              marginBottom: "24px",
            }}
          >
            <div
              role="group"
              aria-label="Sort games"
              style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: "#d4d4d4",
                  marginRight: "4px",
                }}
              >
                SORT:
              </span>
              {SORT_OPTIONS.map((option) => {
                const isActive = sortBy === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSortBy(option.value)}
                    style={{
                      padding: "6px 12px",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      cursor: "pointer",
                      border: isActive
                        ? "1px solid #bef264"
                        : "1px solid rgba(255, 255, 255, 0.25)",
                      backgroundColor: isActive
                        ? "#bef264"
                        : "rgba(255, 255, 255, 0.05)",
                      color: isActive ? "#050708" : "#e5e5e5",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {hasActiveControls && (
              <button
                type="button"
                onClick={resetControls}
                style={{
                  padding: "6px 12px",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  cursor: "pointer",
                  border: "1px solid rgba(190, 242, 100, 0.55)",
                  backgroundColor: "transparent",
                  color: "#bef264",
                }}
              >
                RESET FILTERS ×
              </button>
            )}
          </div>

          {filteredGames.length > 0 ? (
            <div className="game-grid">
              {filteredGames.map((game, index) => renderGameCard(game, index))}
            </div>
          ) : (
            <div className="no-games">
              <h3>NO GAMES FOUND.</h3>
              <p>Try another search or choose a different genre.</p>
              <button type="button" onClick={resetControls}>
                RESET FILTERS <span aria-hidden="true">↗</span>
              </button>
            </div>
          )}
        </section>

        <section className="games-bottom">
          <span>MORE THAN JUST A GAME LIST.</span>
          <h2>KNOW WHAT<br />YOU&apos;RE PLAYING.</h2>
          <p>
            Every game in our library includes an instant PC compatibility benchmark,
            bottleneck analysis, and upgrade suggestions.
          </p>
          <Link href="/compatibility">
            OPEN FULL PC CHECKER <span aria-hidden="true">↗</span>
          </Link>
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