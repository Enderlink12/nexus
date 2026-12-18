"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type GameCategory = "FPS" | "Battle Royale" | "Sandbox";

export interface GameItem {
  name: string;
  genre: string;
  category: GameCategory;
  image: string;
  slug: string;
  number: string;
}

const FILTERS = ["All", "FPS", "Battle Royale", "Sandbox"] as const;
type FilterOption = (typeof FILTERS)[number];

export default function GamesLibrary({ games }: { games: GameItem[] }) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredGames = useMemo(() => {
    const search = query.trim().toLowerCase();

    return games.filter((game) => {
      const matchesFilter =
        activeFilter === "All" || game.category === activeFilter;
      const matchesSearch =
        !search ||
        game.name.toLowerCase().includes(search) ||
        game.genre.toLowerCase().includes(search) ||
        game.category.toLowerCase().includes(search);

      return matchesFilter && matchesSearch;
    });
  }, [games, query, activeFilter]);

  const resetFilters = () => {
    setQuery("");
    setActiveFilter("All");
  };

  return (
    <div className="mt-12">
      {/* Search + filter bar */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter games by genre"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 ${
                  isActive
                    ? "border-lime-300 bg-lime-300 text-black"
                    : "border-white/25 bg-white/[0.04] text-neutral-200 hover:border-lime-300/70 hover:text-lime-300"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-72">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search games or genres..."
              aria-label="Search games or genres"
              className="w-full border border-white/25 bg-[#0b0c0b] px-4 py-2.5 pr-16 text-sm text-white placeholder:text-neutral-400 transition focus:border-lime-300 focus:outline-none focus:ring-1 focus:ring-lime-300"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-neutral-300 transition hover:text-lime-300"
              >
                Clear
              </button>
            )}
          </div>

          <span className="hidden shrink-0 font-mono text-xs text-neutral-300 sm:inline">
            {filteredGames.length}/{games.length}
          </span>
        </div>
      </div>

      {/* Cards or empty state */}
      {filteredGames.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGames.map((game) => (
            <Link
              key={game.slug}
              href={`/games/${game.slug}`}
              className="group block border border-white/20 bg-[#111210] p-5 transition duration-300 hover:border-lime-300/70 hover:bg-[#181b16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
            >
              <div className="relative mb-6 h-56 overflow-hidden border border-white/15 bg-[#20221d]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${game.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <span className="absolute bottom-3 left-3 border border-white/25 bg-black/80 px-2.5 py-1 text-[11px] font-bold tracking-[0.16em] text-white backdrop-blur-sm">
                  {game.genre}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="mb-1.5 font-mono text-xs font-semibold tabular-nums text-lime-300">
                    {game.number}
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight text-white transition group-hover:text-lime-300">
                    {game.name}
                  </h3>
                </div>
                <span className="text-lg text-neutral-200 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime-300">
                  ↗
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="border border-white/20 bg-[#0b0c0b] px-6 py-14 text-center">
          <p className="text-lg font-semibold text-white">No games matched.</p>
          <p className="mt-2 text-sm text-neutral-300">
            Try a different keyword or switch back to all genres.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 border border-lime-300 bg-lime-300 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-black transition hover:bg-white"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}