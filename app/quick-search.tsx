"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ALL_GAMES } from "../lib/games-data";

type SearchGroup = "Pages" | "Games";

interface SearchItem {
  id: string;
  group: SearchGroup;
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
  keywords?: string;
}

const PAGE_ITEMS: SearchItem[] = [
  {
    id: "page-home",
    group: "Pages",
    title: "Home",
    subtitle: "Overview, spotlight, and quick links",
    href: "/",
    keywords: "nexus start landing",
  },
  {
    id: "page-builder",
    group: "Pages",
    title: "PC Builder",
    subtitle: "Pick components and plan a build",
    href: "/builder",
    keywords: "build parts pcbuilder cpu gpu",
  },
  {
    id: "page-compatibility",
    group: "Pages",
    title: "PC Checker",
    subtitle: "Check compatibility and bottlenecks",
    href: "/compatibility",
    keywords: "checker specs performance bottleneck",
  },
  {
    id: "page-games",
    group: "Pages",
    title: "Benchmarks & Games",
    subtitle: `Browse all ${ALL_GAMES.length} games and specs`,
    href: "/games",
    keywords: "library database fps benchmarks",
  },
  {
    id: "page-hardware",
    group: "Pages",
    title: "Hardware",
    subtitle: "Explore GPUs, CPUs, displays, and peripherals",
    href: "/hardware",
    keywords: "graphics card processor monitor mouse keyboard",
  },
  {
    id: "page-guides",
    group: "Pages",
    title: "Guides",
    subtitle: "Gaming, hardware, and performance guides",
    href: "/guides",
    keywords: "tutorials tips help",
  },
  {
    id: "page-community",
    group: "Pages",
    title: "Rig Gallery",
    subtitle: "Browse PC setups shared by the community",
    href: "/community",
    keywords: "social setups builds rigs",
  },
  {
    id: "page-account",
    group: "Pages",
    title: "My Account",
    subtitle: "Sign in and manage your Nexus profile",
    href: "/account",
    keywords: "login profile settings sign in",
  },
];

const GAME_ITEMS: SearchItem[] = ALL_GAMES.map((game) => ({
  id: `game-${game.slug}`,
  group: "Games",
  title: game.name,
  subtitle: `${game.genre} · ${game.platform}`,
  href: `/games/${game.slug}`,
  badge: game.initials,
  keywords: `${game.name} ${game.genre} ${game.platform} ${game.initials} ${game.slug}`,
}));

const FEATURED_SLUGS = new Set(
  ALL_GAMES.filter((game) => Boolean(game.featured)).map(
    (game) => `game-${game.slug}`
  )
);

const FEATURED_GAME_ITEMS = GAME_ITEMS.filter((item) =>
  FEATURED_SLUGS.has(item.id)
).slice(0, 6);

export default function QuickSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const router = useRouter();

  function openPalette() {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }

  function closePalette() {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }

  const results = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) {
      return [...PAGE_ITEMS, ...FEATURED_GAME_ITEMS];
    }

    const matchingPages = PAGE_ITEMS.filter((item) =>
      `${item.title} ${item.subtitle} ${item.keywords ?? ""}`
        .toLowerCase()
        .includes(search)
    );

    const matchingGames = GAME_ITEMS.filter((item) =>
      `${item.title} ${item.subtitle} ${item.keywords ?? ""}`
        .toLowerCase()
        .includes(search)
    );

    return [...matchingPages, ...matchingGames];
  }, [query]);

  const pageResults = results.filter((item) => item.group === "Pages");
  const gameResults = results.filter((item) => item.group === "Games");
  const safeActiveIndex =
    results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          setOpen(false);
          setQuery("");
          setActiveIndex(0);
        } else {
          setQuery("");
          setActiveIndex(0);
          setOpen(true);
        }
        return;
      }

      if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frameId = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      cancelAnimationFrame(frameId);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[safeActiveIndex]?.scrollIntoView({ block: "nearest" });
  }, [open, safeActiveIndex]);

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const selected = results[safeActiveIndex];
      if (selected) {
        closePalette();
        router.push(selected.href);
      }
    }
  }

  function renderResultItem(item: SearchItem, globalIndex: number) {
    const isActive = globalIndex === safeActiveIndex;

    return (
      <Link
        key={item.id}
        href={item.href}
        ref={(el) => {
          itemRefs.current[globalIndex] = el;
        }}
        onMouseEnter={() => setActiveIndex(globalIndex)}
        onClick={closePalette}
        className={`flex items-center justify-between gap-3 border px-3.5 py-2.5 transition ${
          isActive
            ? "border-lime-300/80 bg-lime-300/10"
            : "border-transparent bg-transparent hover:bg-white/[0.04]"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          {item.badge ? (
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center border font-mono text-[11px] font-bold ${
                isActive
                  ? "border-lime-300 bg-lime-300 text-black"
                  : "border-white/20 bg-white/[0.06] text-neutral-200"
              }`}
            >
              {item.badge}
            </span>
          ) : (
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center border text-xs font-bold ${
                isActive
                  ? "border-lime-300/70 bg-lime-300/15 text-lime-300"
                  : "border-white/15 bg-white/[0.04] text-neutral-300"
              }`}
              aria-hidden="true"
            >
              ↗
            </span>
          )}

          <div className="min-w-0">
            <p
              className={`truncate text-sm font-semibold ${
                isActive ? "text-lime-300" : "text-white"
              }`}
            >
              {item.title}
            </p>
            <p className="truncate text-xs text-neutral-300">{item.subtitle}</p>
          </div>
        </div>

        <span
          className={`shrink-0 font-mono text-[11px] ${
            isActive ? "text-lime-300" : "text-neutral-400"
          }`}
          aria-hidden="true"
        >
          {isActive ? "↵" : item.href}
        </span>
      </Link>
    );
  }

  return (
    <>
      {/* Floating trigger button (works on desktop & mobile) */}
      <button
        type="button"
        onClick={openPalette}
        aria-label="Open quick search"
        aria-haspopup="dialog"
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-[999] inline-flex cursor-pointer items-center gap-2.5 border border-white/25 bg-[#111310]/95 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:border-lime-300 hover:text-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-lime-300"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span>Search</span>
        <kbd className="hidden border border-white/20 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-normal text-neutral-200 sm:inline">
          Ctrl K
        </kbd>
      </button>

      {/* Modal overlay */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
          onClick={closePalette}
          className="fixed inset-0 z-[1100] flex items-start justify-center bg-black/80 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-white/25 bg-[#0e100d] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-white/20 px-4 py-3.5">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="shrink-0 text-lime-300"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a page or search any game..."
                aria-label="Search pages and games"
                className="w-full bg-transparent text-sm text-white placeholder:text-neutral-400 focus:outline-none"
              />

              <button
                type="button"
                onClick={closePalette}
                aria-label="Close quick search"
                className="shrink-0 cursor-pointer border border-white/20 bg-white/[0.05] px-2 py-1 font-mono text-[10px] font-bold uppercase text-neutral-200 transition hover:border-lime-300 hover:text-lime-300"
              >
                Esc
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-[55vh] overflow-y-auto p-2.5">
              {results.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <p className="text-sm font-semibold text-white">
                    No matches for &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="mt-1.5 text-xs text-neutral-300">
                    Try a game name, genre, or page like &ldquo;builder&rdquo; or
                    &ldquo;guides&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {pageResults.length > 0 && (
                    <div>
                      <p className="px-3 pb-1.5 pt-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-lime-300">
                        Pages
                      </p>
                      <div className="space-y-1">
                        {pageResults.map((item, idx) =>
                          renderResultItem(item, idx)
                        )}
                      </div>
                    </div>
                  )}

                  {gameResults.length > 0 && (
                    <div>
                      <p className="px-3 pb-1.5 pt-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-lime-300">
                        {query.trim() ? "Matching Games" : "Featured Games"}
                      </p>
                      <div className="space-y-1">
                        {gameResults.map((item, idx) =>
                          renderResultItem(item, pageResults.length + idx)
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[#090a08] px-4 py-2.5 font-mono text-[10px] text-neutral-300">
              <div className="flex items-center gap-3">
                <span>↑ ↓ navigate</span>
                <span>↵ open</span>
                <span>esc close</span>
              </div>
              <span className="text-lime-300">
                {ALL_GAMES.length} games indexed
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}