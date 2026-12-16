"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "../lib/supabase";
import {
  BenchmarkDataset,
  CpuCatalogueRow,
  GpuCatalogueRow,
  RatingLabel,
  evaluateCompatibility,
} from "../lib/compatibility";
import { ALL_GAMES } from "../lib/games-data";
import type { SavedHardwareState } from "./CompatibilityWidget";

const STORAGE_KEY = "nexus_guest_hardware_v1";

const DEFAULT_HARDWARE: SavedHardwareState = {
  cpu: "",
  gpu: "",
  ram: "16 GB DDR4",
  storage: "1 TB NVMe SSD",
  operating_system: "Windows 11",
};

interface RigContextValue {
  hasRig: boolean;
  hardware: SavedHardwareState;
  verdicts: Record<string, RatingLabel>;
  smoothCount: number;
  playableCount: number;
  totalGames: number;
}

const RigContext = createContext<RigContextValue>({
  hasRig: false,
  hardware: DEFAULT_HARDWARE,
  verdicts: {},
  smoothCount: 0,
  playableCount: 0,
  totalGames: ALL_GAMES.length,
});

function badgeStyle(rating: RatingLabel) {
  switch (rating) {
    case "Excellent":
      return {
        color: "#0b0c0b",
        background: "#d9ff70",
        border: "1px solid #d9ff70",
      };
    case "Good":
      return {
        color: "#d9ff70",
        background: "rgba(217, 255, 112, 0.14)",
        border: "1px solid rgba(217, 255, 112, 0.45)",
      };
    case "Needs Improvement":
      return {
        color: "#ffd166",
        background: "rgba(255, 209, 102, 0.12)",
        border: "1px solid rgba(255, 209, 102, 0.4)",
      };
    case "Below Minimum":
      return {
        color: "#ff8585",
        background: "rgba(255, 133, 133, 0.12)",
        border: "1px solid rgba(255, 133, 133, 0.4)",
      };
    default:
      return null;
  }
}

export function RigProvider({ children }: { children: ReactNode }) {
  const [hardware, setHardware] =
    useState<SavedHardwareState>(DEFAULT_HARDWARE);
  const [benchmarks, setBenchmarks] = useState<BenchmarkDataset | null>(null);
  const [cpus, setCpus] = useState<CpuCatalogueRow[]>([]);
  const [gpus, setGpus] = useState<GpuCatalogueRow[]>([]);

  // Load saved rig from localStorage first, then sync Supabase if signed in
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setHardware((prev) => ({ ...prev, ...JSON.parse(raw) }));
      }
    } catch {
      // ignore storage errors
    }

    async function loadAccountRig() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) return;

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

    loadAccountRig();
  }, []);

  // Fetch hardware benchmark catalogues once for the entire library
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

  const hasRig = Boolean(hardware.cpu.trim() && hardware.gpu.trim());

  const { verdicts, smoothCount, playableCount } = useMemo(() => {
    if (!hasRig) {
      return { verdicts: {}, smoothCount: 0, playableCount: 0 };
    }

    const map: Record<string, RatingLabel> = {};
    let smooth = 0;
    let playable = 0;

    for (const game of ALL_GAMES) {
      const overall = evaluateCompatibility(
        hardware,
        game,
        benchmarks,
        cpus,
        gpus
      ).overall;
      map[game.slug] = overall;

      if (overall === "Excellent" || overall === "Good") {
        smooth++;
        playable++;
      } else if (overall === "Needs Improvement") {
        playable++;
      }
    }

    return { verdicts: map, smoothCount: smooth, playableCount: playable };
  }, [hasRig, hardware, benchmarks, cpus, gpus]);

  return (
    <RigContext.Provider
      value={{
        hasRig,
        hardware,
        verdicts,
        smoothCount,
        playableCount,
        totalGames: ALL_GAMES.length,
      }}
    >
      {children}
    </RigContext.Provider>
  );
}

export function RigStatusBanner() {
  const { hasRig, hardware, smoothCount, playableCount, totalGames } =
    useContext(RigContext);

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "12px",
        padding: "14px 18px",
        marginBottom: "24px",
        background: "rgba(217, 255, 112, 0.06)",
        border: "1px solid rgba(217, 255, 112, 0.22)",
        fontSize: "13px",
      }}
    >
      {hasRig ? (
        <>
          <div style={{ color: "#f2f2e9" }}>
            <span
              style={{
                color: "#d9ff70",
                fontWeight: 700,
                fontSize: "11px",
                letterSpacing: "1.6px",
                marginRight: "10px",
              }}
            >
              ACTIVE RIG
            </span>
            <strong>{hardware.cpu}</strong> + <strong>{hardware.gpu}</strong>{" "}
            <span style={{ color: "#a5a69d" }}>
              — {smoothCount}/{totalGames} Recommended · {playableCount}/
              {totalGames} Playable
            </span>
          </div>
          <a
            href="/account"
            style={{
              color: "#d9ff70",
              fontWeight: 600,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Edit saved rig ↗
          </a>
        </>
      ) : (
        <>
          <span style={{ color: "#a5a69d" }}>
            Save your CPU and GPU on your Nexus account to see live
            compatibility badges on every game card.
          </span>
          <a
            href="/account"
            style={{
              color: "#d9ff70",
              fontWeight: 600,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Set up my rig ↗
          </a>
        </>
      )}
    </div>
  );
}

export function GameRigBadge({ slug }: { slug: string }) {
  const { hasRig, verdicts } = useContext(RigContext);
  if (!hasRig) return null;

  const rating = verdicts[slug];
  if (!rating) return null;

  const style = badgeStyle(rating);
  if (!style) return null;

  return (
    <span
      style={{
        ...style,
        display: "inline-block",
        padding: "3px 8px",
        fontSize: "10px",
        fontWeight: 800,
        letterSpacing: "1.2px",
        textTransform: "uppercase",
      }}
    >
      {rating}
    </span>
  );
}