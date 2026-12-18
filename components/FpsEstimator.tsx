"use client";

import { useState } from "react";
import { findCpuPart, findGpuPart } from "../lib/parts-data";

interface GameProfile {
  label: string;
  /** Scaling relative to the Tom's Hardware raster benchmark baseline (1080p/1440p/4K). */
  scale1080: number;
  scale1440: number;
  scale4k: number;
  /** How strongly CPU speed affects frame rate at 1080p / 1440p. */
  cpuSensitivity: number;
}

const GAME_PROFILES: Record<string, GameProfile> = {
  "Cyberpunk 2077": {
    label: "Cyberpunk 2077 (Ultra, RT Off)",
    scale1080: 0.86,
    scale1440: 0.84,
    scale4k: 0.82,
    cpuSensitivity: 0.25,
  },
  "Call of Duty: Warzone": {
    label: "Call of Duty: Warzone (High)",
    scale1080: 1.32,
    scale1440: 1.24,
    scale4k: 1.15,
    cpuSensitivity: 0.45,
  },
  Valorant: {
    label: "Valorant (Competitive)",
    scale1080: 2.9,
    scale1440: 2.55,
    scale4k: 2.1,
    cpuSensitivity: 0.85,
  },
  CS2: {
    label: "Counter-Strike 2 (High)",
    scale1080: 2.25,
    scale1440: 1.95,
    scale4k: 1.6,
    cpuSensitivity: 0.65,
  },
  Fortnite: {
    label: "Fortnite (Competitive)",
    scale1080: 2.1,
    scale1440: 1.8,
    scale4k: 1.45,
    cpuSensitivity: 0.6,
  },
  "Apex Legends": {
    label: "Apex Legends (High)",
    scale1080: 1.8,
    scale1440: 1.6,
    scale4k: 1.3,
    cpuSensitivity: 0.45,
  },
  "Elden Ring": {
    label: "Elden Ring (Max, Unlocked Ref)",
    scale1080: 1.0,
    scale1440: 0.96,
    scale4k: 0.92,
    cpuSensitivity: 0.2,
  },
  "Red Dead Redemption 2": {
    label: "Red Dead Redemption 2 (High)",
    scale1080: 1.02,
    scale1440: 0.98,
    scale4k: 0.92,
    cpuSensitivity: 0.2,
  },
};

export default function FpsEstimator({ cpu, gpu }: { cpu: string; gpu: string }) {
  const [game, setGame] = useState("Cyberpunk 2077");

  const gpuPart = findGpuPart(gpu);
  const cpuPart = findCpuPart(cpu);
  const profile = GAME_PROFILES[game] ?? GAME_PROFILES["Cyberpunk 2077"];

  const base1080 = gpuPart?.raster1080 ?? 95;
  const base1440 = gpuPart?.raster1440 ?? 68;
  const base4k = gpuPart?.raster4k ?? 36;
  const cpuWeight = cpuPart?.gamingWeight ?? 1.0;

  const cpuFactor1080 = 1 + (cpuWeight - 1) * profile.cpuSensitivity;
  const cpuFactor1440 = 1 + (cpuWeight - 1) * profile.cpuSensitivity * 0.55;
  const cpuFactor4k = 1 + (cpuWeight - 1) * profile.cpuSensitivity * 0.2;

  const fps1080 = Math.round(base1080 * profile.scale1080 * cpuFactor1080);
  const fps1440 = Math.round(base1440 * profile.scale1440 * cpuFactor1440);
  const fps4k = Math.round(base4k * profile.scale4k * cpuFactor4k);

  const cards = [
    { label: "1080p", value: fps1080 },
    { label: "1440p", value: fps1440 },
    { label: "4K", value: fps4k },
  ];

  const isLowVramAt4k = Boolean(gpuPart && gpuPart.vramGb <= 8 && fps4k < 35);

  return (
    <div className="rounded border border-white/15 bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="text-base font-black uppercase tracking-[0.04em] text-[#f2f2e9]">
          FPS Estimator
        </h3>
        {gpuPart && (
          <span className="font-mono text-[11px] text-[#d9ff70]">
            {gpuPart.vramGb}GB {gpuPart.memoryGen}
          </span>
        )}
      </div>

      <div className="mb-4 flex flex-col gap-2">
        <label
          htmlFor="game-select"
          className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#c5cab9]"
        >
          Select Game
        </label>
        <select
          id="game-select"
          aria-label="Select Game for FPS Estimate"
          value={game}
          onChange={(e) => setGame(e.target.value)}
          style={{ colorScheme: "dark" }}
          className="w-full cursor-pointer border border-white/20 bg-[#090a08] px-3 py-2.5 text-sm font-semibold text-[#f2f2e9] focus:border-[#d9ff70] focus:outline-none"
        >
          {Object.entries(GAME_PROFILES).map(([key, item]) => (
            <option key={key} value={key} className="bg-[#141712] text-[#f2f2e9]">
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-center">
        {cards.map((item) => (
          <div
            key={item.label}
            className="border border-white/10 bg-[#090a08] px-2 py-4"
          >
            <span className="mb-1 block font-mono text-[11px] text-[#a5aa9a]">
              {item.label}
            </span>
            <span className="text-2xl font-black text-[#d9ff70]">
              {item.value}
            </span>
            <span className="mt-0.5 block font-mono text-[10px] text-[#7f8575]">
              EST. FPS
            </span>
          </div>
        ))}
      </div>

      {isLowVramAt4k && (
        <p className="mt-3 border border-amber-400/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
          8GB VRAM cards can struggle at native 4K Ultra—use 1080p/1440p or upscaling (DLSS/FSR).
        </p>
      )}

      <p className="mt-3 text-[11px] leading-relaxed text-[#8d9282]">
        Illustrative estimate scaled from relative GPU/CPU raster tiers. Real frame rates vary by settings, ray tracing, drivers, and upscaling.
      </p>
    </div>
  );
}