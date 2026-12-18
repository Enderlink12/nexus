"use client";

import { calculatePsuEstimate } from "../lib/parts-data";

export default function PsuCalculator({
  cpu,
  gpu,
  psuWatts,
}: {
  cpu: string;
  gpu: string;
  psuWatts?: number;
}) {
  const { cpuWatts, gpuWatts, systemBase, totalDraw, recommendedPsu, gpuFloor } =
    calculatePsuEstimate(cpu, gpu);

  const hardMinimum = Math.max(
    Math.ceil((totalDraw * 1.15) / 50) * 50,
    gpuFloor ?? 0
  );

  let status: { label: string; className: string } | null = null;
  if (typeof psuWatts === "number") {
    if (psuWatts < hardMinimum) {
      status = {
        label: `Selected ${psuWatts}W is underpowered`,
        className: "border-red-400/50 bg-red-500/10 text-red-200",
      };
    } else if (psuWatts < recommendedPsu) {
      status = {
        label: `Selected ${psuWatts}W has tight headroom`,
        className: "border-amber-400/50 bg-amber-500/10 text-amber-200",
      };
    } else {
      status = {
        label: `Selected ${psuWatts}W looks solid (${psuWatts - totalDraw}W spare)`,
        className: "border-[#d9ff70]/50 bg-[#d9ff70]/10 text-[#d9ff70]",
      };
    }
  }

  return (
    <div className="rounded border border-white/15 bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="text-base font-black uppercase tracking-[0.04em] text-[#f2f2e9]">
          Power Supply (PSU) Estimate
        </h3>
        <span className="font-mono text-[11px] text-[#a5aa9a]">40% Headroom</span>
      </div>

      <div className="space-y-2 text-sm text-[#c5cab9]">
        <div className="flex justify-between">
          <span>CPU Peak / TDP Rating</span>
          <span className="font-mono font-bold text-[#f2f2e9]">~{cpuWatts}W</span>
        </div>
        <div className="flex justify-between">
          <span>GPU Board Power</span>
          <span className="font-mono font-bold text-[#f2f2e9]">~{gpuWatts}W</span>
        </div>
        <div className="flex justify-between">
          <span>Board, RAM, Fans &amp; Drives</span>
          <span className="font-mono font-bold text-[#f2f2e9]">~{systemBase}W</span>
        </div>
        <div className="flex justify-between border-t border-white/10 pt-2.5">
          <span>Estimated System Draw</span>
          <span className="font-mono font-bold text-[#f2f2e9]">~{totalDraw}W</span>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-3">
          <span className="font-bold text-[#d9ff70]">Recommended Unit</span>
          <span className="font-mono text-base font-black text-[#d9ff70]">
            {recommendedPsu}W Min
          </span>
        </div>
      </div>

      {status && (
        <div
          className={`mt-4 border px-3 py-2 font-mono text-xs font-bold ${status.className}`}
        >
          {status.label}
        </div>
      )}

      <a
        href={`https://www.amazon.com/s?k=${recommendedPsu}w+gold+power+supply`}
        target="_blank"
        rel="noreferrer"
        aria-label={`Shop ${recommendedPsu} watt power supplies on Amazon`}
        className="mt-4 block bg-[#f2f2e9] px-3 py-2.5 text-center text-xs font-black uppercase tracking-[0.1em] text-[#090a08] transition hover:bg-[#d9ff70]"
      >
        Shop {recommendedPsu}W PSUs ↗
      </a>
    </div>
  );
}