"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import {
  BenchmarkDataset,
  BottleneckLabel,
  CpuCatalogueRow,
  GpuCatalogueRow,
  RatingLabel,
  evaluateCompatibility,
} from "../lib/compatibility";
import { ALL_GAMES, NexusGame, getGameBySlug } from "../lib/games-data";
import { getSmartUpgrades } from "../lib/upgrades";

const STORAGE_KEY = "nexus_guest_hardware_v1";

export interface SavedHardwareState {
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  operating_system: string;
}

const DEFAULT_HARDWARE: SavedHardwareState = {
  cpu: "",
  gpu: "",
  ram: "16 GB DDR4",
  storage: "1 TB NVMe SSD",
  operating_system: "Windows 11",
};

function statusClassName(label: RatingLabel | BottleneckLabel): string {
  switch (label) {
    case "Excellent":
    case "Balanced system":
      return "excellent";
    case "Good":
      return "good";
    case "Needs Improvement":
    case "Potential CPU bottleneck":
    case "Potential GPU bottleneck":
      return "needs-improvement";
    case "Below Minimum":
      return "below-minimum";
    default:
      return "insufficient";
  }
}

function StatusBadge({ label }: { label: RatingLabel | BottleneckLabel }) {
  return (
    <span className={`compat-status ${statusClassName(label)}`}>{label}</span>
  );
}

export default function CompatibilityWidget({
  fixedGameSlug,
  compact = false,
}: {
  fixedGameSlug?: string;
  compact?: boolean;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    fixedGameSlug || "valorant"
  );
  const [hardware, setHardware] = useState<SavedHardwareState>(DEFAULT_HARDWARE);
  const [userId, setUserId] = useState<string>("");
  const [saveStatus, setSaveStatus] = useState<string>("");
  const [copiedRig, setCopiedRig] = useState(false);

  const [benchmarks, setBenchmarks] = useState<BenchmarkDataset | null>(null);
  const [cpus, setCpus] = useState<CpuCatalogueRow[]>([]);
  const [gpus, setGpus] = useState<GpuCatalogueRow[]>([]);
  const [cpuFocused, setCpuFocused] = useState(false);
  const [gpuFocused, setGpuFocused] = useState(false);

  useEffect(() => {
    if (fixedGameSlug) {
      setSelectedSlug(fixedGameSlug);
    }
  }, [fixedGameSlug]);

  // Load saved hardware from localStorage immediately, then sync Supabase if signed in
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setHardware((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // ignore storage errors
    }

    async function loadAccountHardware() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) return;
      setUserId(session.user.id);

      const { data, error } = await supabase
        .from("hardware_profiles")
        .select("cpu, gpu, ram, storage, operating_system")
        .eq("user_id", session.user.id)
        .maybeSingle();

      const metaHardware = session.user.user_metadata?.hardware;
      const source =
        data && !error && (data.cpu || data.gpu)
          ? data
          : metaHardware && (metaHardware.cpu || metaHardware.gpu)
            ? metaHardware
            : null;

      if (source) {
        const synced: SavedHardwareState = {
          cpu: source.cpu || "",
          gpu: source.gpu || "",
          ram: source.ram || "16 GB DDR4",
          storage: source.storage || "1 TB NVMe SSD",
          operating_system: source.operating_system || "Windows 11",
        };
        setHardware(synced);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(synced));
        } catch {
          // ignore
        }
      }
    }

    loadAccountHardware();
  }, []);

  // Load benchmark + hardware catalogues
  useEffect(() => {
    async function loadDatabases() {
      try {
        const [benchRes, cpuRes, gpuRes] = await Promise.all([
          fetch("/data/hardware/benchmarks/hardware-benchmarks.json"),
          fetch("/data/hardware/cpus.json"),
          fetch("/data/hardware/gpus.json"),
        ]);

        if (benchRes.ok && cpuRes.ok && gpuRes.ok) {
          const [benchData, cpuData, gpuData] = await Promise.all([
            benchRes.json(),
            cpuRes.json(),
            gpuRes.json(),
          ]);
          setBenchmarks(benchData as BenchmarkDataset);
          setCpus(cpuData.rows as CpuCatalogueRow[]);
          setGpus(gpuData.rows as GpuCatalogueRow[]);
        }
      } catch {
        // fail gracefully
      }
    }

    loadDatabases();
  }, []);

  function updateHardware(patch: Partial<SavedHardwareState>) {
    setHardware((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  async function saveToAccount() {
    if (!userId) return;
    setSaveStatus("Saving...");
    const [dbRes, authRes] = await Promise.all([
      supabase.from("hardware_profiles").upsert(
        {
          user_id: userId,
          ...hardware,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      ),
      supabase.auth.updateUser({
        data: { hardware },
      }),
    ]);
    setSaveStatus(
      dbRes.error && authRes.error
        ? "Could not save right now."
        : "Saved to your Nexus account."
    );
  }

  const filteredCpus = useMemo(() => {
    const q = hardware.cpu.trim().toLowerCase();
    if (!cpuFocused || q.length < 2) return [];
    return cpus
      .filter((c) => `${c[1]} ${c[2]}`.toLowerCase().includes(q))
      .slice(0, 7);
  }, [hardware.cpu, cpuFocused, cpus]);

  const filteredGpus = useMemo(() => {
    const q = hardware.gpu.trim().toLowerCase();
    if (!gpuFocused || q.length < 2) return [];
    return gpus
      .filter((g) => `${g[1]} ${g[2]}`.toLowerCase().includes(q))
      .slice(0, 7);
  }, [hardware.gpu, gpuFocused, gpus]);

  const game: NexusGame = useMemo(() => {
    return getGameBySlug(selectedSlug) || ALL_GAMES[0];
  }, [selectedSlug]);

  const report = useMemo(() => {
    return evaluateCompatibility(hardware, game, benchmarks, cpus, gpus);
  }, [hardware, game, benchmarks, cpus, gpus]);

  const upgrades = useMemo(() => {
    return getSmartUpgrades(report, game, benchmarks);
  }, [report, game, benchmarks]);

  const evaluatedCount = [
    report.cpu,
    report.gpu,
    report.ram,
    report.storage,
    report.os,
  ].filter((item) => item.rating !== "Insufficient information").length;

  function handleCopyRigCard() {
    const lines = [
      `NEXUS RIG CHECK — ${game.name}`,
      `Overall Verdict: ${report.overall} (${report.bottleneck.status})`,
      `CPU: ${hardware.cpu || "Not set"} [${report.cpu.rating}]`,
      `GPU: ${hardware.gpu || "Not set"} [${report.gpu.rating}]`,
      `RAM: ${hardware.ram || "Not set"} | Storage: ${hardware.storage || "Not set"}`,
      `Check your PC free on Nexus`,
    ];
    navigator.clipboard?.writeText(lines.join("\n"));
    setCopiedRig(true);
    setTimeout(() => setCopiedRig(false), 2500);
  }

  return (
    <div className={`nexus-compat-widget ${compact ? "is-compact" : ""}`}>
      {/* STEP 1: ENTER OR EDIT PC SPECS */}
      <div className="compat-pc-overview">
        <div className="compat-results-heading">
          <div>
            <p className="compat-eyebrow">
              {userId ? "ACCOUNT + INSTANT CHECKER" : "INSTANT GUEST CHECKER — NO LOGIN NEEDED"}
            </p>
            <h2>Enter your PC specs</h2>
          </div>
          <div className="compat-quick-presets">
            <button
              type="button"
              className="compat-preset-btn"
              onClick={() =>
                updateHardware({
                  cpu: "AMD Ryzen 5 5600X",
                  gpu: "NVIDIA GeForce RTX 3060",
                  ram: "16 GB DDR4",
                  storage: "1 TB NVMe SSD",
                  operating_system: "Windows 11",
                })
              }
            >
              Sample Mid-Range PC
            </button>
            <button
              type="button"
              className="compat-preset-btn"
              onClick={() =>
                updateHardware({
                  cpu: "AMD Ryzen 7 9800X3D",
                  gpu: "NVIDIA GeForce RTX 5090",
                  ram: "32 GB DDR5",
                  storage: "2 TB NVMe SSD",
                  operating_system: "Windows 11",
                })
              }
            >
              Sample Ultra Rig
            </button>
          </div>
        </div>

        <div className="compat-search-grid">
          <div className="compat-search-field">
            <label htmlFor={`cpu-input-${game.slug}`}>PROCESSOR (CPU)</label>
            <input
              id={`cpu-input-${game.slug}`}
              value={hardware.cpu}
              onFocus={() => setCpuFocused(true)}
              onBlur={() => setTimeout(() => setCpuFocused(false), 180)}
              onChange={(e) => {
                updateHardware({ cpu: e.target.value });
                setCpuFocused(true);
              }}
              placeholder="Type CPU e.g. Ryzen 5 5600X or i5-12400"
              autoComplete="off"
            />
            {filteredCpus.length > 0 && (
              <div className="compat-search-results">
                {filteredCpus.map((cpu) => (
                  <button
                    type="button"
                    className="compat-search-result"
                    key={cpu[0]}
                    onMouseDown={() => {
                      updateHardware({ cpu: cpu[1] });
                      setCpuFocused(false);
                    }}
                  >
                    <strong>{cpu[1]}</strong>
                    <span>
                      {cpu[2].toUpperCase()} · {cpu[3] || "N/A"} · {cpu[4]}C/{cpu[5]}T
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="compat-search-field">
            <label htmlFor={`gpu-input-${game.slug}`}>GRAPHICS CARD (GPU)</label>
            <input
              id={`gpu-input-${game.slug}`}
              value={hardware.gpu}
              onFocus={() => setGpuFocused(true)}
              onBlur={() => setTimeout(() => setGpuFocused(false), 180)}
              onChange={(e) => {
                updateHardware({ gpu: e.target.value });
                setGpuFocused(true);
              }}
              placeholder="Type GPU e.g. RTX 4070 or RX 6700 XT"
              autoComplete="off"
            />
            {filteredGpus.length > 0 && (
              <div className="compat-search-results">
                {filteredGpus.map((gpu) => (
                  <button
                    type="button"
                    className="compat-search-result"
                    key={gpu[0]}
                    onMouseDown={() => {
                      updateHardware({ gpu: gpu[1] });
                      setGpuFocused(false);
                    }}
                  >
                    <strong>{gpu[1]}</strong>
                    <span>
                      {gpu[2].toUpperCase()} · {gpu[3] || "N/A"} · {gpu[4]} GB VRAM
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="compat-mini-selects">
          <div className="compat-search-field">
            <label htmlFor={`ram-select-${game.slug}`}>MEMORY (RAM)</label>
            <select
              id={`ram-select-${game.slug}`}
              value={hardware.ram}
              onChange={(e) => updateHardware({ ram: e.target.value })}
            >
              {[
                "4 GB DDR4",
                "8 GB DDR4",
                "12 GB DDR4",
                "16 GB DDR4",
                "32 GB DDR4",
                "16 GB DDR5",
                "32 GB DDR5",
                "64 GB DDR5",
              ].map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="compat-search-field">
            <label htmlFor={`storage-select-${game.slug}`}>STORAGE</label>
            <select
              id={`storage-select-${game.slug}`}
              value={hardware.storage}
              onChange={(e) => updateHardware({ storage: e.target.value })}
            >
              {[
                "500 GB HDD",
                "1 TB HDD",
                "500 GB SATA SSD",
                "1 TB SATA SSD",
                "500 GB NVMe SSD",
                "1 TB NVMe SSD",
                "2 TB NVMe SSD",
                "4 TB NVMe SSD",
              ].map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="compat-search-field">
            <label htmlFor={`os-select-${game.slug}`}>OPERATING SYSTEM</label>
            <select
              id={`os-select-${game.slug}`}
              value={hardware.operating_system}
              onChange={(e) =>
                updateHardware({ operating_system: e.target.value })
              }
            >
              <option value="Windows 11">Windows 11</option>
              <option value="Windows 10">Windows 10</option>
              <option value="Linux">Linux</option>
              <option value="macOS">macOS</option>
            </select>
          </div>
        </div>

        <div className="compat-account-bar">
          {userId ? (
            <>
              <button
                type="button"
                className="compat-save-btn"
                onClick={saveToAccount}
              >
                Save build to my account ↗
              </button>
              {saveStatus && <span className="compat-save-note">{saveStatus}</span>}
            </>
          ) : (
            <span className="compat-save-note">
              Your specs auto-save in this browser.{" "}
              <a href="/account">Sign in</a> to sync across devices.
            </span>
          )}
        </div>
      </div>

      {/* GAME SELECTOR (SHOWN WHEN NOT EMBEDDED ON A SINGLE GAME PAGE) */}
      {!fixedGameSlug && (
        <div className="compat-selector">
          <label htmlFor="game-select">SELECT A GAME (40 TITLES)</label>
          <select
            id="game-select"
            value={selectedSlug}
            onChange={(event) => setSelectedSlug(event.target.value)}
          >
            {ALL_GAMES.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} ({item.genre})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* RESULTS PANEL */}
      <section className="compat-results">
        <div className="compat-results-heading">
          <div>
            <p className="compat-eyebrow">COMPATIBILITY REPORT</p>
            <h2>{game.name}</h2>
          </div>
          <div className="compat-header-actions">
            <span className="compat-count">{evaluatedCount} / 5 EVALUATED</span>
            <button
              type="button"
              className="compat-share-btn"
              onClick={handleCopyRigCard}
            >
              {copiedRig ? "Copied Rig Card ✓" : "Share Rig Card ↗"}
            </button>
          </div>
        </div>

        <div className="compat-summary-grid">
          <div className="compat-summary-card">
            <div className="compat-summary-top">
              <span>OVERALL VERDICT</span>
              <StatusBadge label={report.overall} />
            </div>
            <p>
              {report.overall === "Excellent"
                ? "Your PC comfortably exceeds recommended hardware targets."
                : report.overall === "Good"
                  ? "Your PC meets recommended specifications for smooth gameplay."
                  : report.overall === "Needs Improvement"
                    ? "Playable above minimum specs, though upgrading weaker parts will boost FPS."
                    : report.overall === "Below Minimum"
                      ? "One or more components fall below official minimum requirements."
                      : "Type your CPU and GPU above to get an instant benchmark score."}
            </p>
          </div>

          <div className="compat-summary-card">
            <div className="compat-summary-top">
              <span>BOTTLENECK & BALANCE</span>
              <StatusBadge label={report.bottleneck.status} />
            </div>
            <p>{report.bottleneck.detail}</p>
          </div>
        </div>

        {/* SMART UPGRADE FINDER */}
        {upgrades.suggestions.length > 0 && (
          <div className="nexus-upgrade-box">
            <div className="nexus-upgrade-header">
              <span className="compat-eyebrow">SMART UPGRADE FINDER</span>
              <h3>Recommended {upgrades.suggestions[0].component} Upgrades</h3>
              <p>{upgrades.headline}</p>
            </div>

            <div className="nexus-upgrade-grid">
              {upgrades.suggestions.map((item) => (
                <div className="nexus-upgrade-card" key={item.name}>
                  <span className="nexus-upgrade-tag">
                    {item.brand.toUpperCase()} {item.component}
                  </span>
                  <strong>{item.name}</strong>
                  <span className="nexus-upgrade-spec">{item.detail}</span>
                  <p>{item.reason}</p>
                  <a
                    href={item.amazonUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="nexus-upgrade-link"
                  >
                    Check price on Amazon ↗
                  </a>
                </div>
              ))}
            </div>
            <p className="nexus-upgrade-disclosure">
              Affiliate disclosure: As an Amazon Associate, Nexus may earn from
              qualifying purchases at no extra cost to you.
            </p>
          </div>
        )}

        <div className="compat-component">
          <div>
            <strong>PROCESSOR (CPU)</strong>
            <p>Your PC: {hardware.cpu || "Not entered"}</p>
            <p>Minimum: {game.minimumCPU}</p>
            <p>Recommended: {game.recommendedCPU}</p>
            <p className="compat-eval-detail">{report.cpu.summary}</p>
          </div>
          <StatusBadge label={report.cpu.rating} />
        </div>

        <div className="compat-component">
          <div>
            <strong>GRAPHICS CARD (GPU)</strong>
            <p>Your PC: {hardware.gpu || "Not entered"}</p>
            <p>Minimum: {game.minimumGPU}</p>
            <p>Recommended: {game.recommendedGPU}</p>
            <p className="compat-eval-detail">{report.gpu.summary}</p>
          </div>
          <StatusBadge label={report.gpu.rating} />
        </div>

        <div className="compat-component">
          <div>
            <strong>MEMORY (RAM)</strong>
            <p>Your PC: {hardware.ram || "Not entered"}</p>
            <p>Minimum: {game.minimumRamGb} GB</p>
            <p>
              Recommended:{" "}
              {game.recommendedRamGb === null
                ? "Not specified"
                : `${game.recommendedRamGb} GB`}
            </p>
            <p className="compat-eval-detail">{report.ram.summary}</p>
          </div>
          <StatusBadge label={report.ram.rating} />
        </div>

        <div className="compat-component">
          <div>
            <strong>STORAGE</strong>
            <p>Your PC: {hardware.storage || "Not entered"}</p>
            <p>
              Required space: {game.minimumStorageGb} GB
              {game.ssdRecommended ? " (SSD recommended)" : ""}
            </p>
            <p className="compat-eval-detail">{report.storage.summary}</p>
          </div>
          <StatusBadge label={report.storage.rating} />
        </div>

        <div className="compat-component">
          <div>
            <strong>OPERATING SYSTEM</strong>
            <p>Your PC: {hardware.operating_system || "Not entered"}</p>
            <p>Minimum: {game.minimumOS}</p>
            <p className="compat-eval-detail">{report.os.summary}</p>
          </div>
          <StatusBadge label={report.os.rating} />
        </div>

        <div className="compat-note">
          <strong>IMPORTANT NOTES</strong>
          <p>{game.note}</p>
        </div>
      </section>
    </div>
  );
}