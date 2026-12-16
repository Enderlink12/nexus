"use client";

export default function PsuCalculator({ cpu, gpu }: { cpu: string, gpu: string }) {
  // Heuristic wattage estimation based on part tiers
  let gpuWatts = 200;
  if (gpu.includes("4090")) gpuWatts = 450;
  else if (gpu.includes("4080") || gpu.includes("7900 XTX")) gpuWatts = 320;
  else if (gpu.includes("4070") || gpu.includes("7800")) gpuWatts = 250;
  else if (gpu.includes("4060") || gpu.includes("7600")) gpuWatts = 160;

  let cpuWatts = 105;
  if (cpu.includes("i9") || cpu.includes("Ryzen 9")) cpuWatts = 170;
  else if (cpu.includes("i7") || cpu.includes("Ryzen 7")) cpuWatts = 120;
  else if (cpu.includes("i3") || cpu.includes("Ryzen 3")) cpuWatts = 65;

  const systemBase = 120; // Motherboard, RAM, Fans, Drives
  const totalDraw = cpuWatts + gpuWatts + systemBase;
  const recommendedPsu = Math.ceil((totalDraw * 1.4) / 50) * 50; // 40% headroom, rounded to nearest 50W

  return (
    <div className="psu-panel" style={{ background: "rgba(255,255,255,0.03)", padding: "24px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)" }}>
      <h3 style={{ color: "#f2f2e9", marginTop: 0 }}>Power Supply (PSU) Estimate</h3>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", color: "#a5a69d" }}>
        <span>System Power Draw:</span>
        <span style={{ color: "#f2f2e9", fontWeight: "bold" }}>~{totalDraw}W</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "12px" }}>
        <span style={{ color: "#d9ff70", fontWeight: "bold" }}>Recommended Unit:</span>
        <span style={{ color: "#d9ff70", fontWeight: "bold" }}>{recommendedPsu}W Minimum</span>
      </div>
      <a href={`https://www.amazon.com/s?k=${recommendedPsu}w+gold+power+supply`} target="_blank" rel="noreferrer" 
         style={{ display: "block", marginTop: "16px", background: "#f2f2e9", color: "#090a08", padding: "10px", textAlign: "center", textDecoration: "none", borderRadius: "4px", fontWeight: "bold" }}
         aria-label={`Shop ${recommendedPsu} watt power supplies on Amazon`}>
        Shop {recommendedPsu}W PSUs ↗
      </a>
    </div>
  );
}