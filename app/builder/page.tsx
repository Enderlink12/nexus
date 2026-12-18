"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PsuCalculator from "../../components/PsuCalculator";
import FpsEstimator from "../../components/FpsEstimator";

const CPU_OPTIONS = [
  { value: "AMD Ryzen 5 7600X", label: "AMD Ryzen 5 7600X" },
  { value: "AMD Ryzen 7 7800X3D", label: "AMD Ryzen 7 7800X3D" },
  { value: "Intel Core i5-13600K", label: "Intel Core i5-13600K" },
  { value: "Intel Core i9-14900K", label: "Intel Core i9-14900K" },
] as const;

const GPU_OPTIONS = [
  { value: "NVIDIA RTX 4060", label: "NVIDIA RTX 4060" },
  { value: "NVIDIA RTX 4070 Super", label: "NVIDIA RTX 4070 Super" },
  { value: "NVIDIA RTX 4080 Super", label: "NVIDIA RTX 4080 Super" },
  { value: "NVIDIA RTX 4090", label: "NVIDIA RTX 4090" },
  { value: "AMD Radeon RX 7800 XT", label: "AMD Radeon RX 7800 XT" },
  { value: "AMD Radeon RX 7900 XTX", label: "AMD Radeon RX 7900 XTX" },
] as const;

const RAM_OPTIONS = [
  { value: "16GB DDR5-5200", label: "16GB DDR5-5200" },
  { value: "32GB DDR5-6000", label: "32GB DDR5-6000 (Recommended)" },
  { value: "64GB DDR5-6000", label: "64GB DDR5-6000" },
] as const;

type CpuValue = (typeof CPU_OPTIONS)[number]["value"];
type GpuValue = (typeof GPU_OPTIONS)[number]["value"];
type RamValue = (typeof RAM_OPTIONS)[number]["value"];

interface BuildPreset {
  id: string;
  label: string;
  subtitle: string;
  cpu: CpuValue;
  gpu: GpuValue;
  ram: RamValue;
}

interface SavedBuild {
  id: string;
  name: string;
  cpu: CpuValue;
  gpu: GpuValue;
  ram: RamValue;
  savedAt: string;
}

const BUILD_PRESETS: BuildPreset[] = [
  {
    id: "starter",
    label: "Starter",
    subtitle: "Ryzen 5 + RTX 4060",
    cpu: "AMD Ryzen 5 7600X",
    gpu: "NVIDIA RTX 4060",
    ram: "16GB DDR5-5200",
  },
  {
    id: "balanced",
    label: "Balanced",
    subtitle: "Ryzen 5 + RTX 4070 Super",
    cpu: "AMD Ryzen 5 7600X",
    gpu: "NVIDIA RTX 4070 Super",
    ram: "32GB DDR5-6000",
  },
  {
    id: "amd-flagship",
    label: "AMD Flagship",
    subtitle: "7800X3D + RX 7900 XTX",
    cpu: "AMD Ryzen 7 7800X3D",
    gpu: "AMD Radeon RX 7900 XTX",
    ram: "32GB DDR5-6000",
  },
  {
    id: "maxed",
    label: "Maxed Out",
    subtitle: "i9-14900K + RTX 4090",
    cpu: "Intel Core i9-14900K",
    gpu: "NVIDIA RTX 4090",
    ram: "64GB DDR5-6000",
  },
];

const DEFAULT_BUILD = {
  cpu: "AMD Ryzen 5 7600X" as CpuValue,
  gpu: "NVIDIA RTX 4070 Super" as GpuValue,
  ram: "32GB DDR5-6000" as RamValue,
};

const STORAGE_KEY = "nexus-saved-builds-v1";
const MAX_SAVED_BUILDS = 6;

const CPU_VALUES = CPU_OPTIONS.map((item) => item.value) as readonly CpuValue[];
const GPU_VALUES = GPU_OPTIONS.map((item) => item.value) as readonly GpuValue[];
const RAM_VALUES = RAM_OPTIONS.map((item) => item.value) as readonly RamValue[];

function pickValidOption<T extends string>(
  raw: string | null,
  allowed: readonly T[],
  fallback: T
): T {
  return raw && allowed.includes(raw as T) ? (raw as T) : fallback;
}

function getBrandTag(part: string): string {
  if (part.startsWith("AMD")) return "AMD";
  if (part.startsWith("NVIDIA")) return "NVIDIA";
  if (part.startsWith("Intel")) return "INTEL";
  return "DDR5";
}

function getBrandClass(brand: string): string {
  if (brand === "AMD") return "border-red-400/40 bg-red-500/10 text-red-300";
  if (brand === "NVIDIA") return "border-[#d9ff70]/45 bg-[#d9ff70]/10 text-[#d9ff70]";
  if (brand === "INTEL") return "border-sky-400/40 bg-sky-500/10 text-sky-300";
  return "border-white/20 bg-white/[0.06] text-neutral-200";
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
      .filter((entry): entry is SavedBuild => {
        return (
          Boolean(entry) &&
          typeof entry.id === "string" &&
          typeof entry.name === "string" &&
          typeof entry.savedAt === "string" &&
          CPU_VALUES.includes(entry.cpu) &&
          GPU_VALUES.includes(entry.gpu) &&
          RAM_VALUES.includes(entry.ram)
        );
      })
      .slice(0, MAX_SAVED_BUILDS);
  } catch {
    return [];
  }
}

function BuilderContent() {
  const searchParams = useSearchParams();

  const [cpu, setCpu] = useState<CpuValue>(() =>
    pickValidOption(searchParams.get("cpu"), CPU_VALUES, DEFAULT_BUILD.cpu)
  );
  const [gpu, setGpu] = useState<GpuValue>(() =>
    pickValidOption(searchParams.get("gpu"), GPU_VALUES, DEFAULT_BUILD.gpu)
  );
  const [ram, setRam] = useState<RamValue>(() =>
    pickValidOption(searchParams.get("ram"), RAM_VALUES, DEFAULT_BUILD.ram)
  );
  const [buildName, setBuildName] = useState(() =>
    (searchParams.get("name") ?? "").slice(0, 40)
  );

  const [savedBuilds, setSavedBuilds] = useState<SavedBuild[]>([]);
  const [feedback, setFeedback] = useState<{
    type: "discord" | "link" | "saved" | "error";
    message: string;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      setSavedBuilds(parseSavedBuilds(window.localStorage.getItem(STORAGE_KEY)));
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const activePreset = useMemo(
    () =>
      BUILD_PRESETS.find(
        (preset) => preset.cpu === cpu && preset.gpu === gpu && preset.ram === ram
      ) ?? null,
    [cpu, gpu, ram]
  );

  function showFeedback(
    type: "discord" | "link" | "saved" | "error",
    message: string
  ) {
    setFeedback({ type, message });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFeedback(null), 2600);
  }

  function syncUrl(next: {
    cpu: CpuValue;
    gpu: GpuValue;
    ram: RamValue;
    name: string;
  }) {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    params.set("cpu", next.cpu);
    params.set("gpu", next.gpu);
    params.set("ram", next.ram);
    if (next.name.trim()) {
      params.set("name", next.name.trim());
    }
    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, "", nextUrl);
  }

  function getShareUrl(): string {
    const params = new URLSearchParams();
    params.set("cpu", cpu);
    params.set("gpu", gpu);
    params.set("ram", ram);
    if (buildName.trim()) {
      params.set("name", buildName.trim());
    }
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  }

  function applyBuild(next: {
    cpu: CpuValue;
    gpu: GpuValue;
    ram: RamValue;
    name?: string;
  }) {
    const nextName = next.name ?? buildName;
    setCpu(next.cpu);
    setGpu(next.gpu);
    setRam(next.ram);
    if (next.name !== undefined) {
      setBuildName(next.name);
    }
    syncUrl({ cpu: next.cpu, gpu: next.gpu, ram: next.ram, name: nextName });
  }

  async function handleCopyDiscord() {
    const title = buildName.trim() || "My Nexus PC Build";
    const shareUrl = getShareUrl();
    const lines = [
      `**${title}**`,
      `• **CPU:** ${cpu}`,
      `• **GPU:** ${gpu}`,
      `• **RAM:** ${ram}`,
      `Open in Nexus Builder: ${shareUrl}`,
    ];
    const ok = await copyTextToClipboard(lines.join("\n"));
    if (ok) {
      showFeedback("discord", "Copied formatted build for Discord!");
    } else {
      showFeedback("error", "Could not access clipboard. Try copying the URL instead.");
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
      (activePreset ? `${activePreset.label} Build` : `Custom ${gpu.replace("NVIDIA ", "").replace("AMD Radeon ", "")}`);

    const entry: SavedBuild = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: label,
      cpu,
      gpu,
      ram,
      savedAt: new Date().toLocaleDateString("en-CA", {
        month: "short",
        day: "numeric",
      }),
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

  function handleReset() {
    applyBuild({ ...DEFAULT_BUILD, name: "" });
  }

  const cpuBrand = getBrandTag(cpu);
  const gpuBrand = getBrandTag(gpu);
  const displayName = buildName.trim() || (activePreset ? `${activePreset.label} Build` : "Custom Rig");

  return (
    <main className="mx-auto max-w-[1400px] px-4 py-10 text-[#f5f5ed] sm:px-6 lg:py-14">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#d9ff70]">
            <span className="h-2 w-2 rounded-full bg-[#d9ff70]" aria-hidden="true" />
            <span>Interactive Rig Planner</span>
          </p>
          <h1 className="text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            NEXUS BUILDER<span className="text-[#d9ff70]">.</span>
          </h1>
          <p className="mt-2 max-w-xl text-base text-[#c5cab9] sm:text-lg">
            Pick your core hardware, load starter builds, check power and FPS estimates, and share your list in one click.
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
            onClick={handleReset}
            className="cursor-pointer border border-white/15 bg-transparent px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#c5cab9] transition hover:border-white/40 hover:text-white"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Live action status message */}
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

      {/* Quick Starter Presets */}
      <section aria-labelledby="starter-builds-heading" className="mb-10">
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
                  applyBuild({
                    cpu: preset.cpu,
                    gpu: preset.gpu,
                    ram: preset.ram,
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
                  {preset.ram}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Builder Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {/* LEFT COLUMN: Hardware Configuration + Summary */}
        <div className="space-y-6">
          <section
            aria-labelledby="hardware-config"
            className="border border-white/15 bg-[#111310] p-5 sm:p-6"
          >
            <h2
              id="hardware-config"
              className="mb-5 text-lg font-black uppercase tracking-[0.04em] text-[#d9ff70]"
            >
              1. Hardware Configuration
            </h2>

            <div className="space-y-5">
              {/* Optional Rig Name */}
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
                  onChange={(e) => {
                    const nextName = e.target.value;
                    setBuildName(nextName);
                    syncUrl({ cpu, gpu, ram, name: nextName });
                  }}
                  placeholder="e.g. Desk Rig 2026"
                  className="w-full border border-white/20 bg-[#191c16] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7f8575] focus:border-[#d9ff70] focus:outline-none"
                />
              </div>

              {/* CPU */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="cpu-select"
                    className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#c5cab9]"
                  >
                    Processor (CPU)
                  </label>
                  <span
                    className={`border px-2 py-0.5 font-mono text-[10px] font-bold ${getBrandClass(
                      cpuBrand
                    )}`}
                  >
                    {cpuBrand}
                  </span>
                </div>
                <select
                  id="cpu-select"
                  aria-label="Select Processor"
                  value={cpu}
                  onChange={(e) =>
                    applyBuild({
                      cpu: e.target.value as CpuValue,
                      gpu,
                      ram,
                    })
                  }
                  style={{ colorScheme: "dark" }}
                  className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3.5 py-3 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                >
                  {CPU_OPTIONS.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      className="bg-[#141712] text-[#f5f5ed]"
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* GPU */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="gpu-select"
                    className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#c5cab9]"
                  >
                    Graphics Card (GPU)
                  </label>
                  <span
                    className={`border px-2 py-0.5 font-mono text-[10px] font-bold ${getBrandClass(
                      gpuBrand
                    )}`}
                  >
                    {gpuBrand}
                  </span>
                </div>
                <select
                  id="gpu-select"
                  aria-label="Select Graphics Card"
                  value={gpu}
                  onChange={(e) =>
                    applyBuild({
                      cpu,
                      gpu: e.target.value as GpuValue,
                      ram,
                    })
                  }
                  style={{ colorScheme: "dark" }}
                  className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3.5 py-3 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                >
                  {GPU_OPTIONS.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      className="bg-[#141712] text-[#f5f5ed]"
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* RAM */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="ram-select"
                    className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#c5cab9]"
                  >
                    Memory (RAM)
                  </label>
                  <span className="border border-white/20 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-bold text-neutral-200">
                    DDR5
                  </span>
                </div>
                <select
                  id="ram-select"
                  aria-label="Select Memory"
                  value={ram}
                  onChange={(e) =>
                    applyBuild({
                      cpu,
                      gpu,
                      ram: e.target.value as RamValue,
                    })
                  }
                  style={{ colorScheme: "dark" }}
                  className="w-full cursor-pointer border border-white/20 bg-[#191c16] px-3.5 py-3 text-sm font-semibold text-white focus:border-[#d9ff70] focus:outline-none"
                >
                  {RAM_OPTIONS.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      className="bg-[#141712] text-[#f5f5ed]"
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Build Summary Card */}
          <section
            aria-labelledby="build-summary-heading"
            className="border border-[#d9ff70]/30 bg-[#111310] p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3
                id="build-summary-heading"
                className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#d9ff70]"
              >
                Current Spec Sheet
              </h3>
              <span className="truncate text-xs font-bold text-white">
                {displayName}
              </span>
            </div>

            <dl className="divide-y divide-white/10 text-sm">
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-[#a5aa9a]">
                  CPU
                </dt>
                <dd className="text-right font-semibold text-white">{cpu}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-[#a5aa9a]">
                  GPU
                </dt>
                <dd className="text-right font-semibold text-white">{gpu}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-[#a5aa9a]">
                  RAM
                </dt>
                <dd className="text-right font-semibold text-white">{ram}</dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/compatibility"
                className="inline-flex items-center gap-2 border border-[#d9ff70] bg-[#d9ff70] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition hover:bg-transparent group"
              >
                <span className="text-[#0b0c0b] transition group-hover:text-[#d9ff70]">
                  Full PC Checker
                </span>
                <span
                  aria-hidden="true"
                  className="text-[#0b0c0b] transition group-hover:text-[#d9ff70]"
                >
                  ↗
                </span>
              </Link>
              <Link
                href="/games"
                className="inline-flex items-center gap-2 border border-white/25 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition hover:border-[#d9ff70] group"
              >
                <span className="text-white transition group-hover:text-[#d9ff70]">
                  Browse Games
                </span>
                <span
                  aria-hidden="true"
                  className="text-white transition group-hover:text-[#d9ff70]"
                >
                  ↗
                </span>
              </Link>
            </div>
          </section>

          {/* Locally Saved Builds */}
          {savedBuilds.length > 0 && (
            <section
              aria-labelledby="saved-builds-heading"
              className="border border-white/15 bg-[#111310] p-5 sm:p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3
                  id="saved-builds-heading"
                  className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#d9ff70]"
                >
                  Saved Builds (This Browser)
                </h3>
                <span className="font-mono text-[11px] text-[#a5aa9a]">
                  {savedBuilds.length}/{MAX_SAVED_BUILDS}
                </span>
              </div>

              <div className="space-y-2.5">
                {savedBuilds.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 border border-white/12 bg-[#0b0c0b] px-3.5 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">
                        {item.name}
                        <span className="ml-2 font-mono text-[10px] font-normal text-[#a5aa9a]">
                          {item.savedAt}
                        </span>
                      </p>
                      <p className="truncate text-xs text-[#c5cab9]">
                        {item.cpu} · {item.gpu} · {item.ram}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          applyBuild({
                            cpu: item.cpu,
                            gpu: item.gpu,
                            ram: item.ram,
                            name: item.name,
                          })
                        }
                        className="cursor-pointer border border-[#d9ff70]/60 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#d9ff70] transition hover:bg-[#d9ff70] hover:text-[#0b0c0b]"
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSavedBuild(item.id)}
                        aria-label={`Delete saved build ${item.name}`}
                        className="cursor-pointer border border-white/20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#c5cab9] transition hover:border-red-400/60 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT COLUMN: Performance & Power Engines */}
        <section
          aria-labelledby="performance-metrics"
          className="border border-white/15 bg-[#111310] p-5 sm:p-6"
        >
          <h2
            id="performance-metrics"
            className="mb-5 text-lg font-black uppercase tracking-[0.04em] text-[#d9ff70]"
          >
            2. Analytics &amp; Performance
          </h2>
          <div className="space-y-6">
            <PsuCalculator cpu={cpu} gpu={gpu} />
            <FpsEstimator cpu={cpu} gpu={gpu} />
          </div>
        </section>
      </div>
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