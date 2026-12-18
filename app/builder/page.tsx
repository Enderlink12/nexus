"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PsuCalculator from "../../components/PsuCalculator";
import FpsEstimator from "../../components/FpsEstimator";
import {
  CASE_PARTS,
  COOLER_PARTS,
  CPU_PARTS,
  CpuBrand,
  DEFAULT_FULL_BUILD,
  FullBuildSelection,
  GPU_PARTS,
  GpuBrand,
  MOTHERBOARD_PARTS,
  PSU_PARTS,
  RAM_PARTS,
  STORAGE_PARTS,
  calculatePsuEstimate,
  checkBuildCompatibility,
  findCpuPart,
  findGpuPart,
  findPsuPart,
} from "../../lib/parts-data";
import {
  PartSlot,
  STORES_BY_REGION,
  ShopRegion,
  StoreId,
  getActiveStore,
  getPartShopLinks,
  getPartShopUrl,
} from "../../lib/shop-links";

interface BuildPreset extends FullBuildSelection {
  id: string;
  label: string;
  subtitle: string;
}

interface SavedBuild extends FullBuildSelection {
  id: string;
  name: string;
  savedAt: string;
}

const BUILD_PRESETS: BuildPreset[] = [
  {
    id: "budget-1080p",
    label: "Budget 1080p",
    subtitle: "Ryzen 5 5600 + Arc B580",
    cpu: "AMD Ryzen 5 5600",
    gpu: "Intel Arc B580",
    ram: "16GB DDR4-3200",
    motherboard: "B550 ATX (AM4 · DDR4)",
    storage: "1TB PCIe 4.0 NVMe SSD",
    cooler: "Single-Tower Air Cooler (120mm)",
    psu: "650W 80+ Gold",
    pcCase: "ATX Mid-Tower (Airflow)",
  },
  {
    id: "sweet-spot",
    label: "1440p Sweet Spot",
    subtitle: "Ryzen 5 7600X + RX 9070",
    ...DEFAULT_FULL_BUILD,
  },
  {
    id: "intel-creator",
    label: "Gaming + Creator",
    subtitle: "Ultra 7 265K + RTX 5070 Ti",
    cpu: "Intel Core Ultra 7 265K",
    gpu: "NVIDIA RTX 5070 Ti",
    ram: "64GB DDR5-6000",
    motherboard: "Z890 ATX (LGA 1851 · DDR5)",
    storage: "2TB PCIe 4.0 NVMe SSD",
    cooler: "360mm AIO Liquid Cooler",
    psu: "1000W 80+ Gold (ATX 3.1)",
    pcCase: "ATX Mid-Tower (Airflow)",
  },
  {
    id: "maxed-5090",
    label: "Maxed Out",
    subtitle: "9800X3D + RTX 5090",
    cpu: "AMD Ryzen 7 9800X3D",
    gpu: "NVIDIA RTX 5090",
    ram: "64GB DDR5-6000",
    motherboard: "X870 ATX (AM5 · DDR5)",
    storage: "4TB PCIe 4.0 NVMe SSD",
    cooler: "360mm AIO Liquid Cooler",
    psu: "1200W 80+ Platinum (ATX 3.1)",
    pcCase: "Dual-Chamber Showcase (ATX)",
  },
];

const SPEC_ROWS: { slot: PartSlot; label: string }[] = [
  { slot: "cpu", label: "CPU" },
  { slot: "gpu", label: "GPU" },
  { slot: "ram", label: "RAM" },
  { slot: "motherboard", label: "Board" },
  { slot: "storage", label: "Storage" },
  { slot: "cooler", label: "Cooler" },
  { slot: "psu", label: "PSU" },
  { slot: "pcCase", label: "Case" },
];

const STORAGE_KEY = "nexus-saved-builds-v1";
const SHOP_PREFS_KEY = "nexus-shop-prefs-v1";
const MAX_SAVED_BUILDS = 6;

const CPU_NAMES = CPU_PARTS.map((p) => p.name);
const GPU_NAMES = GPU_PARTS.map((p) => p.name);
const RAM_NAMES = RAM_PARTS.map((p) => p.name);
const MOBO_NAMES = MOTHERBOARD_PARTS.map((p) => p.name);
const STORAGE_NAMES = STORAGE_PARTS.map((p) => p.name);
const COOLER_NAMES = COOLER_PARTS.map((p) => p.name);
const PSU_NAMES = PSU_PARTS.map((p) => p.name);
const CASE_NAMES = CASE_PARTS.map((p) => p.name);

function pickValid(
  raw: string | null | undefined,
  allowed: string[],
  fallback: string
): string {
  return raw && allowed.includes(raw) ? raw : fallback;
}

function getBrandClass(brand: string): string {
  if (brand === "AMD") return "border-red-400/40 bg-red-500/10 text-red-300";
  if (brand === "NVIDIA")
    return "border-[#d9ff70]/45 bg-[#d9ff70]/10 text-[#d9ff70]";
  if (brand === "Intel") return "border-sky-400/40 bg-sky-500/10 text-sky-300";
  return "border-white/20 bg-white/[0.06] text-neutral-200";
}

function defaultMoboForCpu(cpuName: string, ramName: string): string {
  const cpu = findCpuPart(cpuName);
  const isDdr4 = ramName.includes("DDR4");
  if (cpu?.socket === "AM4") return "B550 ATX (AM4 · DDR4)";
  if (cpu?.socket === "LGA 1700")
    return isDdr4 ? "B760 mATX (LGA 1700 · DDR4)" : "Z790 ATX (LGA 1700 · DDR5)";
  if (cpu?.socket === "LGA 1851") return "Z890 ATX (LGA 1851 · DDR5)";
  return "B650 ATX (AM5 · DDR5)";
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand below
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function parseSavedBuilds(raw: string | null): SavedBuild[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry) =>
          entry && typeof entry.id === "string" && typeof entry.name === "string"
      )
      .map((entry): SavedBuild => {
        const cpu = pickValid(entry.cpu, CPU_NAMES, DEFAULT_FULL_BUILD.cpu);
        const gpu = pickValid(entry.gpu, GPU_NAMES, DEFAULT_FULL_BUILD.gpu);
        const ram = pickValid(entry.ram, RAM_NAMES, DEFAULT_FULL_BUILD.ram);
        return {
          id: entry.id,
          name: entry.name,
          savedAt: typeof entry.savedAt === "string" ? entry.savedAt : "",
          cpu,
          gpu,
          ram,
          motherboard: pickValid(
            entry.motherboard,
            MOBO_NAMES,
            defaultMoboForCpu(cpu, ram)
          ),
          storage: pickValid(
            entry.storage,
            STORAGE_NAMES,
            DEFAULT_FULL_BUILD.storage
          ),
          cooler: pickValid(
            entry.cooler,
            COOLER_NAMES,
            DEFAULT_FULL_BUILD.cooler
          ),
          psu: pickValid(entry.psu, PSU_NAMES, DEFAULT_FULL_BUILD.psu),
          pcCase: pickValid(
            entry.pcCase,
            CASE_NAMES,
            DEFAULT_FULL_BUILD.pcCase
          ),
        };
      })
      .slice(0, MAX_SAVED_BUILDS);
  } catch {
    return [];
  }
}

function InlineShopLink({
  href,
  label,
  storeName,
}: {
  href: string;
  label: string;
  storeName: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Search ${label} on ${storeName}`}
      className="group inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] underline-offset-4 hover:underline"
    >
      <span className="text-[#d9ff70] transition group-hover:text-white">
        Shop ↗
      </span>
    </a>
  );
}

function BuilderContent() {
  const searchParams = useSearchParams();

  const [build, setBuild] = useState<FullBuildSelection>(() => {
    const cpu = pickValid(
      searchParams.get("cpu"),
      CPU_NAMES,
      DEFAULT_FULL_BUILD.cpu
    );
    const gpu = pickValid(
      searchParams.get("gpu"),
      GPU_NAMES,
      DEFAULT_FULL_BUILD.gpu
    );
    const ram = pickValid(
      searchParams.get("ram"),
      RAM_NAMES,
      DEFAULT_FULL_BUILD.ram
    );
    return {
      cpu,
      gpu,
      ram,
      motherboard: pickValid(
        searchParams.get("mobo"),
        MOBO_NAMES,
        defaultMoboForCpu(cpu, ram)
      ),
      storage: pickValid(
        searchParams.get("storage"),
        STORAGE_NAMES,
        DEFAULT_FULL_BUILD.storage
      ),
      cooler: pickValid(
        searchParams.get("cooler"),
        COOLER_NAMES,
        DEFAULT_FULL_BUILD.cooler
      ),
      psu: pickValid(searchParams.get("psu"), PSU_NAMES, DEFAULT_FULL_BUILD.psu),
      pcCase: pickValid(
        searchParams.get("case"),
        CASE_NAMES,
        DEFAULT_FULL_BUILD.pcCase
      ),
    };
  });

  const [buildName, setBuildName] = useState(() =>
    (searchParams.get("name") ?? "").slice(0, 40)
  );
  const [cpuFilter, setCpuFilter] = useState<"All" | CpuBrand>("All");
  const [gpuFilter, setGpuFilter] = useState<"All" | GpuBrand>("All");
  const [shopRegion, setShopRegion] = useState<ShopRegion>("CA");
  const [preferredStore, setPreferredStore] = useState<StoreId>("amazon");
  const [savedBuilds, setSavedBuilds] = useState<SavedBuild[]>([]);
  const [feedback, setFeedback] = useState<{
    type: "discord" | "link" | "saved" | "shop" | "error";
    message: string;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      setSavedBuilds(parseSavedBuilds(window.localStorage.getItem(STORAGE_KEY)));
      const savedPrefs = window.localStorage.getItem(SHOP_PREFS_KEY);
      if (savedPrefs) {
        const parsed = JSON.parse(savedPrefs);
        const nextRegion: ShopRegion = parsed.region === "US" ? "US" : "CA";
        const validIds = STORES_BY_REGION[nextRegion].map((s) => s.id);
        const nextStore: StoreId = validIds.includes(parsed.storeId)
          ? parsed.storeId
          : STORES_BY_REGION[nextRegion][0].id;
        setShopRegion(nextRegion);
        setPreferredStore(nextStore);
      }
    } catch {
      // Ignore storage access errors
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function updateShopPrefs(nextRegion: ShopRegion, nextStore: StoreId) {
    const validIds = STORES_BY_REGION[nextRegion].map((s) => s.id);
    const resolvedStore = validIds.includes(nextStore)
      ? nextStore
      : STORES_BY_REGION[nextRegion][0].id;
    setShopRegion(nextRegion);
    setPreferredStore(resolvedStore);
    try {
      window.localStorage.setItem(
        SHOP_PREFS_KEY,
        JSON.stringify({ region: nextRegion, storeId: resolvedStore })
      );
    } catch {
      // Ignore storage access errors
    }
  }

  const activeStore = getActiveStore(shopRegion, preferredStore);
  const regionStores = STORES_BY_REGION[shopRegion];

  const visibleCpus = useMemo(
    () =>
      CPU_PARTS.filter(
        (part) =>
          cpuFilter === "All" || part.brand === cpuFilter || part.name === build.cpu
      ),
    [cpuFilter, build.cpu]
  );

  const visibleGpus = useMemo(
    () =>
      GPU_PARTS.filter(
        (part) =>
          gpuFilter === "All" || part.brand === gpuFilter || part.name === build.gpu
      ),
    [gpuFilter, build.gpu]
  );

  const activePreset = useMemo(
    () =>
      BUILD_PRESETS.find(
        (p) =>
          p.cpu === build.cpu &&
          p.gpu === build.gpu &&
          p.ram === build.ram &&
          p.motherboard === build.motherboard &&
          p.storage === build.storage &&
          p.cooler === build.cooler &&
          p.psu === build.psu &&
          p.pcCase === build.pcCase
      ) ?? null,
    [build]
  );

  const notices = useMemo(() => checkBuildCompatibility(build), [build]);
  const errorCount = notices.filter((n) => n.severity === "error").length;
  const warningCount = notices.filter((n) => n.severity === "warning").length;

  const selectedCpu = findCpuPart(build.cpu);
  const selectedGpu = findGpuPart(build.gpu);
  const selectedPsu = findPsuPart(build.psu);
  const powerInfo = useMemo(
    () => calculatePsuEstimate(build.cpu, build.gpu),
    [build.cpu, build.gpu]
  );

  function showFeedback(
    type: "discord" | "link" | "saved" | "shop" | "error",
    message: string
  ) {
    setFeedback({ type, message });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFeedback(null), 2600);
  }

  function buildParams(next: FullBuildSelection, nextName: string) {
    const params = new URLSearchParams();
    params.set("cpu", next.cpu);
    params.set("gpu", next.gpu);
    params.set("ram", next.ram);
    params.set("mobo", next.motherboard);
    params.set("storage", next.storage);
    params.set("cooler", next.cooler);
    params.set("psu", next.psu);
    params.set("case", next.pcCase);
    if (nextName.trim()) {
      params.set("name", nextName.trim());
    }
    return params;
  }

  function updateBuild(patch: Partial<FullBuildSelection>, nextName?: string) {
    const merged = { ...build, ...patch };
    const finalName = nextName ?? buildName;
    setBuild(merged);
    if (nextName !== undefined) setBuildName(nextName);
    if (typeof window !== "undefined") {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}?${buildParams(merged, finalName).toString()}`
      );
    }
  }

  function getShareUrl(): string {
    return `${window.location.origin}${window.location.pathname}?${buildParams(
      build,
      buildName
    ).toString()}`;
  }

  async function handleCopyDiscord() {
    const title = buildName.trim() || "My Nexus PC Build";
    const statusText =
      errorCount > 0
        ? `${errorCount} compatibility issue(s)`
        : warningCount > 0
        ? `Compatible (${warningCount} tip/warning)`
        : "All checks passed";

    const lines = [
      `**${title}**`,
      `• **CPU:** ${build.cpu}`,
      `• **GPU:** ${build.gpu}`,
      `• **RAM:** ${build.ram}`,
      `• **Motherboard:** ${build.motherboard}`,
      `• **Storage:** ${build.storage}`,
      `• **Cooler:** ${build.cooler}`,
      `• **PSU:** ${build.psu} (est. draw ~${powerInfo.totalDraw}W, rec. ${powerInfo.recommendedPsu}W+)`,
      `• **Case:** ${build.pcCase}`,
      `• **Check:** ${statusText}`,
      `Open in Nexus Builder: ${getShareUrl()}`,
    ];

    const ok = await copyTextToClipboard(lines.join("\n"));
    if (ok) {
      showFeedback("discord", "Copied full 8-part build for Discord!");
    } else {
      showFeedback("error", "Could not access clipboard. Copy the URL instead.");
    }
  }

  async function handleCopyShoppingList() {
    const title = buildName.trim() || "My Nexus PC Build";
    const lines = [
      `**${title} — Shopping List (${activeStore.label})**`,
      ...SPEC_ROWS.map(
        ({ slot, label }) =>
          `• **${label}:** ${build[slot]} — ${getPartShopUrl(
            slot,
            build[slot],
            shopRegion,
            activeStore.id
          )}`
      ),
      `Note: Search links show live listings — verify model, socket, and price before buying.`,
    ];

    const ok = await copyTextToClipboard(lines.join("\n"));
    if (ok) {
      showFeedback(
        "shop",
        `Copied shopping list with ${activeStore.label} links!`
      );
    } else {
      showFeedback("error", "Could not access clipboard.");
    }
  }

  async function handleCopyShareLink() {
    const ok = await copyTextToClipboard(getShareUrl());
    if (ok) {
      showFeedback("link", "Share link copied to clipboard!");
    } else {
      showFeedback("error", "Could not copy link. Copy the address bar URL instead.");
    }
  }

  function handleSaveBuild() {
    const label =
      buildName.trim() ||
      (activePreset
        ? `${activePreset.label} Build`
        : `Custom ${build.gpu.replace("NVIDIA ", "").replace("AMD Radeon ", "")}`);

    const entry: SavedBuild = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: label,
      savedAt: new Date().toLocaleDateString("en-CA", {
        month: "short",
        day: "numeric",
      }),
      ...build,
    };

    const nextSaved = [entry, ...savedBuilds].slice(0, MAX_SAVED_BUILDS);
    setSavedBuilds(nextSaved);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSaved));
      showFeedback("saved", `Saved "${label}" in this browser.`);
    } catch {
      showFeedback("error", "Browser storage is unavailable right now.");
    }
  }

  function handleDeleteSavedBuild(id: string) {
    const nextSaved = savedBuilds.filter((item) => item.id !== id);
    setSavedBuilds(nextSaved);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSaved));
    } catch {
      // Ignore storage errors
    }
  }

  const displayName =
    buildName.trim() || (activePreset ? `${activePreset.label} Build` : "Custom Rig");

  return (
    <main className="mx-auto max-w-[1400px] px-4 py-10 text-[#f5f5ed] sm:px-6 lg:py-14">
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#d9ff70]">
            <span className="h-2 w-2 rounded-full bg-[#d9ff70]" aria-hidden="true" />
            <span>
              {CPU_PARTS.length} CPUs · {GPU_PARTS.length} GPUs · 8-Slot Planner
            </span>
          </p>
          <h1 className="text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            NEXUS BUILDER<span className="text-[#d9ff70]">.</span>
          </h1>
          <p className="mt-2 max-w-2xl text-base text-[#c5cab9] sm:text-lg">
            Start from a preset or customize every part, verify compatibility live, compare store listings, and estimate power and FPS below.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleCopyDiscord}
            className="cursor-pointer border border-[#d9ff70] bg-[#d9ff70] px-4 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-[#0b0c0b] transition hover:bg-transparent hover:text-[#d9ff70]"
          >
            {feedback?.type === "discord" ? "Copied for Discord ✓" : "Copy for Discord"}
          </button>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="cursor-pointer border border-white/25 bg-white/[0.05] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:border-[#d9ff70] hover:text-[#d9ff70]"
          >
            {feedback?.type === "link" ? "Link Copied ✓" : "Copy Share Link"}
          </button>

          <button
            type="button"
            onClick={handleSaveBuild}
            className="cursor-pointer border border-white/25 bg-white/[0.05] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:border-[#d9ff70] hover:text-[#d9ff70]"
          >
            {feedback?.type === "saved" ? "Saved ✓" : "Save Build"}
          </button>

          <button
            type="button"
            onClick={() => updateBuild(DEFAULT_FULL_BUILD, "")}
            className="cursor-pointer border border-white/15 bg-transparent px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#c5cab9] transition hover:border-white/40 hover:text-white"
          >
            Reset
          </button>
        </div>
      </div>

      {/* FEEDBACK BANNER */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`mb-6 border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] ${
            feedback.type === "error"
              ? "border-red-400/50 bg-red-500/10 text-red-200"
              : "border-[#d9ff70]/60 bg-[#d9ff70]/10 text-[#d9ff70]"
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* QUICK STARTER BUILDS */}
      <section aria-labelledby="starter-builds-heading" className="mb-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="starter-builds-heading"
            className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#d9ff70]"
          >
            Quick Starter Builds
          </h2>
          <span className="font-mono text-[11px] text-[#c5cab9]">
            {activePreset ? `Active: ${activePreset.label}` : "Custom combination"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BUILD_PRESETS.map((preset) => {
            const isActive = activePreset?.id === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  updateBuild({
                    cpu: preset.cpu,
                    gpu: preset.gpu,
                    ram: preset.ram,
                    motherboard: preset.motherboard,
                    storage: preset.storage,
                    cooler: preset.cooler,
                    psu: preset.psu,
                    pcCase: preset.pcCase,
                  })
                }
                className={`cursor-pointer border p-4 text-left transition ${
                  isActive
                    ? "border-[#d9ff70] bg-[#d9ff70]/12"
                    : "border-white/15 bg-[#111310] hover:border-white/35 hover:bg-[#191c16]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-black uppercase tracking-[0.06em] ${
                      isActive ? "text-[#d9ff70]" : "text-white"
                    }`}
                  >
                    {preset.label}
                  </span>
                  {isActive && (
                    <span className="font-mono text-[10px] font-bold uppercase text-[#d9ff70]">
                      Active
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#c5cab9]">{preset.subtitle}</p>
                <p className="mt-2 font-mono text-[11px] text-[#a5aa9a]">
                  {preset.ram} · {preset.psu}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* MAIN WORKSPACE: LEFT = PICK PARTS, RIGHT = STICKY SUMMARY & BUY */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.85fr)]">
        {/* LEFT: PICK YOUR PARTS */}
        <section
          aria-labelledby="hardware-config"
          className="border border-white/15 bg-[#111310] p-5 sm:p-6"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <h2
              id="hardware-config"
              className="text-lg font-black uppercase tracking-[0.04em] text-[#d9ff70]"
            >
              1. Pick Your Parts
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#a5aa9a]">
              Inline shop links → {activeStore.label}
            </span>
          </div>

          <div className="space-y-8">
            {/* Build Name */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="build-name"
                className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#c5cab9]"
              >
                Build Name (Optional)
              </label>
              <input
                id="build-name"
                type="text"
                maxLength={40}
                value={buildName}
                onChange={(e) => updateBuild({}, e.target.value)}
                placeholder="e.g. Desk Rig 2026"
                className="w-full border border-white/20 bg-[#191c16] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7f8575] focus:border-[#d9ff70] focus:outline-none"
              />
            </div>

            {/* GROUP A: CORE COMPONENTS */}
            <div className="space-y-5">
              <h3 className="border-l-2 border-[#d9ff70] pl-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
                Core Components
              </h3>

              {/* CPU */}
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="cpu-select"
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#c5cab9]"
                    >
                      Processor (CPU)
                    </label>
                    <InlineShopLink
                      href={getPartShopUrl("cpu", build.cpu, shopRegion, activeStore.id)}
                      label={build.cpu}
                      storeName={activeStore.label}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(["All", "AMD", "Intel"] as const).map((brand) => (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => setCpuFilter(brand)}
                        className={`cursor-pointer border px-2 py-0.5 font-mono text-[10px] font-bold uppercase transition ${
                          cpuFilter === brand
                            ? "border-[#d9ff70] bg-[#d9ff70] text-[#0b0c0b]"
                            : "border-white/20 bg-white/[0.04] text-[#c5cab9] hover:border-white/40"
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>
                <select
                  id="cpu-select"
                  aria-label="Select Processor"
                  value={build.cpu}
                  onChange={(e) => updateBuild({ cpu: e.target.value })}
                  style={{ colorScheme: "dark" }}
                  className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3.5 py-3 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                >
                  {visibleCpus.map((part) => (
                    <option
                      key={part.name}
                      value={part.name}
                      className="bg-[#141712] text-[#f5f5ed]"
                    >
                      {part.name} ({part.socket} · {part.coresThreads} · {part.powerWatts}W)
                    </option>
                  ))}
                </select>
                {selectedCpu && (
                  <p className="font-mono text-[11px] text-[#a5aa9a]">
                    <span
                      className={`mr-2 inline-block border px-1.5 py-0.5 text-[10px] font-bold ${getBrandClass(
                        selectedCpu.brand
                      )}`}
                    >
                      {selectedCpu.brand}
                    </span>
                    {selectedCpu.socket} · {selectedCpu.coresThreads} ·{" "}
                    {selectedCpu.memorySupport.join("/")}
                  </p>
                )}
              </div>

              {/* GPU */}
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="gpu-select"
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#c5cab9]"
                    >
                      Graphics Card (GPU)
                    </label>
                    <InlineShopLink
                      href={getPartShopUrl("gpu", build.gpu, shopRegion, activeStore.id)}
                      label={build.gpu}
                      storeName={activeStore.label}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(["All", "NVIDIA", "AMD", "Intel"] as const).map((brand) => (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => setGpuFilter(brand)}
                        className={`cursor-pointer border px-2 py-0.5 font-mono text-[10px] font-bold uppercase transition ${
                          gpuFilter === brand
                            ? "border-[#d9ff70] bg-[#d9ff70] text-[#0b0c0b]"
                            : "border-white/20 bg-white/[0.04] text-[#c5cab9] hover:border-white/40"
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>
                <select
                  id="gpu-select"
                  aria-label="Select Graphics Card"
                  value={build.gpu}
                  onChange={(e) => updateBuild({ gpu: e.target.value })}
                  style={{ colorScheme: "dark" }}
                  className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3.5 py-3 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                >
                  {visibleGpus.map((part) => (
                    <option
                      key={part.name}
                      value={part.name}
                      className="bg-[#141712] text-[#f5f5ed]"
                    >
                      {part.name} ({part.vramGb}GB {part.memoryGen} · {part.powerWatts}W)
                    </option>
                  ))}
                </select>
                {selectedGpu && (
                  <p className="font-mono text-[11px] text-[#a5aa9a]">
                    <span
                      className={`mr-2 inline-block border px-1.5 py-0.5 text-[10px] font-bold ${getBrandClass(
                        selectedGpu.brand
                      )}`}
                    >
                      {selectedGpu.brand}
                    </span>
                    {selectedGpu.vramGb}GB {selectedGpu.memoryGen} · {selectedGpu.powerWatts}W
                    {selectedGpu.minRecommendedPsu
                      ? ` · ${selectedGpu.minRecommendedPsu}W+ PSU ref`
                      : ""}
                  </p>
                )}
              </div>

              {/* Motherboard + RAM */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="mobo-select"
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#c5cab9]"
                    >
                      Motherboard
                    </label>
                    <InlineShopLink
                      href={getPartShopUrl(
                        "motherboard",
                        build.motherboard,
                        shopRegion,
                        activeStore.id
                      )}
                      label={build.motherboard}
                      storeName={activeStore.label}
                    />
                  </div>
                  <select
                    id="mobo-select"
                    value={build.motherboard}
                    onChange={(e) => updateBuild({ motherboard: e.target.value })}
                    style={{ colorScheme: "dark" }}
                    className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3 py-2.5 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                  >
                    {MOTHERBOARD_PARTS.map((part) => (
                      <option
                        key={part.name}
                        value={part.name}
                        className="bg-[#141712] text-[#f5f5ed]"
                      >
                        {part.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="ram-select"
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#c5cab9]"
                    >
                      Memory (RAM)
                    </label>
                    <InlineShopLink
                      href={getPartShopUrl("ram", build.ram, shopRegion, activeStore.id)}
                      label={build.ram}
                      storeName={activeStore.label}
                    />
                  </div>
                  <select
                    id="ram-select"
                    value={build.ram}
                    onChange={(e) => updateBuild({ ram: e.target.value })}
                    style={{ colorScheme: "dark" }}
                    className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3 py-2.5 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                  >
                    {RAM_PARTS.map((part) => (
                      <option
                        key={part.name}
                        value={part.name}
                        className="bg-[#141712] text-[#f5f5ed]"
                      >
                        {part.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* GROUP B: STORAGE & COOLING */}
            <div className="space-y-4 border-t border-white/10 pt-6">
              <h3 className="border-l-2 border-[#d9ff70] pl-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
                Storage &amp; Cooling
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="storage-select"
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#c5cab9]"
                    >
                      Storage
                    </label>
                    <InlineShopLink
                      href={getPartShopUrl(
                        "storage",
                        build.storage,
                        shopRegion,
                        activeStore.id
                      )}
                      label={build.storage}
                      storeName={activeStore.label}
                    />
                  </div>
                  <select
                    id="storage-select"
                    value={build.storage}
                    onChange={(e) => updateBuild({ storage: e.target.value })}
                    style={{ colorScheme: "dark" }}
                    className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3 py-2.5 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                  >
                    {STORAGE_PARTS.map((part) => (
                      <option
                        key={part.name}
                        value={part.name}
                        className="bg-[#141712] text-[#f5f5ed]"
                      >
                        {part.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="cooler-select"
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#c5cab9]"
                    >
                      CPU Cooler
                    </label>
                    <InlineShopLink
                      href={getPartShopUrl(
                        "cooler",
                        build.cooler,
                        shopRegion,
                        activeStore.id
                      )}
                      label={build.cooler}
                      storeName={activeStore.label}
                    />
                  </div>
                  <select
                    id="cooler-select"
                    value={build.cooler}
                    onChange={(e) => updateBuild({ cooler: e.target.value })}
                    style={{ colorScheme: "dark" }}
                    className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3 py-2.5 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                  >
                    {COOLER_PARTS.map((part) => (
                      <option
                        key={part.name}
                        value={part.name}
                        className="bg-[#141712] text-[#f5f5ed]"
                      >
                        {part.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* GROUP C: POWER & CASE */}
            <div className="space-y-4 border-t border-white/10 pt-6">
              <h3 className="border-l-2 border-[#d9ff70] pl-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
                Power &amp; Case
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="psu-select"
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#c5cab9]"
                    >
                      Power Supply (PSU)
                    </label>
                    <InlineShopLink
                      href={getPartShopUrl("psu", build.psu, shopRegion, activeStore.id)}
                      label={build.psu}
                      storeName={activeStore.label}
                    />
                  </div>
                  <select
                    id="psu-select"
                    value={build.psu}
                    onChange={(e) => updateBuild({ psu: e.target.value })}
                    style={{ colorScheme: "dark" }}
                    className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3 py-2.5 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                  >
                    {PSU_PARTS.map((part) => (
                      <option
                        key={part.name}
                        value={part.name}
                        className="bg-[#141712] text-[#f5f5ed]"
                      >
                        {part.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="case-select"
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#c5cab9]"
                    >
                      Case Size
                    </label>
                    <InlineShopLink
                      href={getPartShopUrl(
                        "pcCase",
                        build.pcCase,
                        shopRegion,
                        activeStore.id
                      )}
                      label={build.pcCase}
                      storeName={activeStore.label}
                    />
                  </div>
                  <select
                    id="case-select"
                    value={build.pcCase}
                    onChange={(e) => updateBuild({ pcCase: e.target.value })}
                    style={{ colorScheme: "dark" }}
                    className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3 py-2.5 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                  >
                    {CASE_PARTS.map((part) => (
                      <option
                        key={part.name}
                        value={part.name}
                        className="bg-[#141712] text-[#f5f5ed]"
                      >
                        {part.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT: STICKY BUILD SUMMARY, COMPATIBILITY & SHOP LINKS */}
        <aside
          aria-labelledby="build-summary-heading"
          className="border border-[#d9ff70]/35 bg-[#111310] p-5 sm:p-6 lg:sticky lg:top-28"
        >
          {/* Summary Header */}
          <div className="mb-4 flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-4">
            <div className="min-w-0">
              <h2
                id="build-summary-heading"
                className="text-lg font-black uppercase tracking-[0.04em] text-[#d9ff70]"
              >
                2. Your Build
              </h2>
              <p className="mt-0.5 truncate text-xs text-[#c5cab9]">{displayName}</p>
            </div>

            <span
              className={`border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                errorCount > 0
                  ? "border-red-400/50 bg-red-500/15 text-red-200"
                  : warningCount > 0
                  ? "border-amber-400/50 bg-amber-500/15 text-amber-200"
                  : "border-[#d9ff70]/50 bg-[#d9ff70]/15 text-[#d9ff70]"
              }`}
            >
              {errorCount > 0
                ? `${errorCount} Issue${errorCount === 1 ? "" : "s"}`
                : warningCount > 0
                ? `${warningCount} Tip${warningCount === 1 ? "" : "s"}`
                : "All Clear"}
            </span>
          </div>

          {/* Compatibility Notices */}
          <div className="mb-4 space-y-2">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className={`border px-3 py-2 text-xs ${
                  notice.severity === "error"
                    ? "border-red-400/45 bg-red-500/10 text-red-100"
                    : notice.severity === "warning"
                    ? "border-amber-400/45 bg-amber-500/10 text-amber-100"
                    : "border-[#d9ff70]/45 bg-[#d9ff70]/10 text-[#e8ffb0]"
                }`}
              >
                <p className="font-black uppercase tracking-[0.06em]">{notice.title}</p>
                <p className="mt-0.5 opacity-90">{notice.detail}</p>
              </div>
            ))}
          </div>

          {/* Quick Power Glance + Jump to Performance */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border border-white/12 bg-[#0b0c0b] px-3 py-2.5 font-mono text-[11px]">
            <span className="text-[#c5cab9]">
              Est. draw <strong className="text-white">~{powerInfo.totalDraw}W</strong> · Rec.{" "}
              <strong className="text-[#d9ff70]">{powerInfo.recommendedPsu}W+</strong>
            </span>
            <a
              href="#performance-section"
              className="font-bold uppercase tracking-[0.08em] underline-offset-4 hover:underline"
            >
              <span className="text-[#d9ff70]">Power &amp; FPS ↓</span>
            </a>
          </div>

          {/* Store Region & Default Store Controls */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#a5aa9a]">
              Parts &amp; Store Search
            </span>
            <div
              role="group"
              aria-label="Store region"
              className="flex items-center border border-white/20 bg-[#0b0c0b]"
            >
              {(["CA", "US"] as const).map((region) => (
                <button
                  key={region}
                  type="button"
                  aria-pressed={shopRegion === region}
                  onClick={() => updateShopPrefs(region, preferredStore)}
                  className={`cursor-pointer px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition ${
                    shopRegion === region
                      ? "bg-[#d9ff70] text-[#0b0c0b]"
                      : "text-[#c5cab9] hover:text-white"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {regionStores.map((store) => {
              const isSelected = activeStore.id === store.id;
              return (
                <button
                  key={store.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateShopPrefs(shopRegion, store.id)}
                  className={`cursor-pointer border px-2 py-1 font-mono text-[10px] font-bold uppercase transition ${
                    isSelected
                      ? "border-[#d9ff70] bg-[#d9ff70]/15 text-[#d9ff70]"
                      : "border-white/15 bg-white/[0.03] text-[#c5cab9] hover:border-white/35 hover:text-white"
                  }`}
                >
                  {store.shortLabel}
                </button>
              );
            })}
          </div>

          {/* 8-Part Compact Spec & Buy List */}
          <div className="divide-y divide-white/10">
            {SPEC_ROWS.map(({ slot, label }) => {
              const partName = build[slot];
              const links = getPartShopLinks(slot, partName, shopRegion);
              return (
                <div key={slot} className="py-2.5">
                  <div className="mb-1.5 flex items-baseline justify-between gap-2">
                    <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#a5aa9a]">
                      {label}
                    </span>
                    <span className="text-right text-xs font-semibold text-white">
                      {partName}
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-end gap-1">
                    {links.map((store) => {
                      const isDefault = store.id === activeStore.id;
                      return (
                        <a
                          key={store.id}
                          href={store.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Search ${partName} on ${store.label}`}
                          className={`group inline-flex items-center border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase transition ${
                            isDefault
                              ? "border-[#d9ff70]/70 bg-[#d9ff70]/15 hover:bg-[#d9ff70]"
                              : "border-white/15 bg-[#0b0c0b] hover:border-[#d9ff70]"
                          }`}
                        >
                          <span
                            className={
                              isDefault
                                ? "text-[#d9ff70] transition group-hover:text-[#0b0c0b]"
                                : "text-[#c5cab9] transition group-hover:text-[#d9ff70]"
                            }
                          >
                            {store.shortLabel} ↗
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-[#8d9282]">
            Links open live store searches—verify exact model, socket, size, and seller before buying.
          </p>

          <div className="mt-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={handleCopyShoppingList}
              className="w-full cursor-pointer border border-[#d9ff70] bg-[#d9ff70] px-4 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-[#0b0c0b] transition hover:bg-transparent hover:text-[#d9ff70]"
            >
              {feedback?.type === "shop"
                ? "Shopping List Copied ✓"
                : `Copy Shopping List (${activeStore.shortLabel})`}
            </button>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/compatibility"
                className="group flex items-center justify-center gap-1 border border-white/25 bg-white/[0.04] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition hover:border-[#d9ff70]"
              >
                <span className="text-white transition group-hover:text-[#d9ff70]">
                  PC Checker ↗
                </span>
              </Link>
              <Link
                href="/games"
                className="group flex items-center justify-center gap-1 border border-white/25 bg-white/[0.04] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition hover:border-[#d9ff70]"
              >
                <span className="text-white transition group-hover:text-[#d9ff70]">
                  Games ↗
                </span>
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* FULL-WIDTH ROW: POWER & FPS ESTIMATES SIDE-BY-SIDE */}
      <section
        id="performance-section"
        aria-labelledby="performance-metrics"
        className="mt-10 scroll-mt-28 border border-white/15 bg-[#111310] p-5 sm:p-6"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <h2
            id="performance-metrics"
            className="text-lg font-black uppercase tracking-[0.04em] text-[#d9ff70]"
          >
            3. Power &amp; FPS Estimates
          </h2>
          <span className="font-mono text-[11px] text-[#a5aa9a]">
            {build.cpu} + {build.gpu}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PsuCalculator
            cpu={build.cpu}
            gpu={build.gpu}
            psuWatts={selectedPsu?.watts}
          />
          <FpsEstimator cpu={build.cpu} gpu={build.gpu} />
        </div>
      </section>

      {/* BOTTOM FULL-WIDTH ROW: SAVED BUILDS */}
      {savedBuilds.length > 0 && (
        <section
          aria-labelledby="saved-builds-heading"
          className="mt-8 border border-white/15 bg-[#111310] p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h2
              id="saved-builds-heading"
              className="text-base font-black uppercase tracking-[0.04em] text-[#d9ff70]"
            >
              Saved Builds (This Browser)
            </h2>
            <span className="font-mono text-[11px] text-[#a5aa9a]">
              {savedBuilds.length}/{MAX_SAVED_BUILDS}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {savedBuilds.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 border border-white/12 bg-[#0b0c0b] p-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-white">
                    {item.name}
                    {item.savedAt && (
                      <span className="ml-2 font-mono text-[10px] font-normal text-[#a5aa9a]">
                        {item.savedAt}
                      </span>
                    )}
                  </p>
                  <p className="mt-1 truncate text-xs text-[#c5cab9]">{item.cpu}</p>
                  <p className="truncate text-xs text-[#c5cab9]">{item.gpu}</p>
                  <p className="mt-1 truncate font-mono text-[10px] text-[#a5aa9a]">
                    {item.ram} · {item.psu}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateBuild(
                        {
                          cpu: item.cpu,
                          gpu: item.gpu,
                          ram: item.ram,
                          motherboard: item.motherboard,
                          storage: item.storage,
                          cooler: item.cooler,
                          psu: item.psu,
                          pcCase: item.pcCase,
                        },
                        item.name
                      )
                    }
                    className="flex-1 cursor-pointer border border-[#d9ff70]/60 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#d9ff70] transition hover:bg-[#d9ff70] hover:text-[#0b0c0b]"
                  >
                    Load
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSavedBuild(item.id)}
                    aria-label={`Delete saved build ${item.name}`}
                    className="cursor-pointer border border-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#c5cab9] transition hover:border-red-400/60 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default function BuilderPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-[1400px] px-4 py-14 text-[#c5cab9] sm:px-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#d9ff70]">
            Loading Nexus Builder...
          </p>
        </main>
      }
    >
      <BuilderContent />
    </Suspense>
  );
}