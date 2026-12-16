"use client";
import { useState } from "react";

export default function FpsEstimator({ cpu, gpu }: { cpu: string, gpu: string }) {
  const [game, setGame] = useState("Cyberpunk 2077");

  // Dynamic calculation based on hardware tiers
  let baseGpuScore = 60;
  if (gpu.includes("4090")) baseGpuScore = 180;
  else if (gpu.includes("4080") || gpu.includes("7900 XTX")) baseGpuScore = 140;
  else if (gpu.includes("4070") || gpu.includes("7800")) baseGpuScore = 100;
  else if (gpu.includes("4060") || gpu.includes("7600")) baseGpuScore = 75;

  let gameMultiplier = 1.0;
  if (game === "Cyberpunk 2077") gameMultiplier = 0.7;
  if (game === "Valorant" || game === "CS2") gameMultiplier = 2.5;
  if (game === "Call of Duty: Warzone") gameMultiplier = 1.2;

  const fps1080 = Math.round(baseGpuScore * gameMultiplier * 1.3);
  const fps1440 = Math.round(baseGpuScore * gameMultiplier);
  const fps4k = Math.round(baseGpuScore * gameMultiplier * 0.6);

  return (
    <div className="fps-panel" style={{ background: "rgba(255,255,255,0.03)", padding: "24px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)", marginTop: "24px" }}>
      <h3 style={{ color: "#f2f2e9", marginTop: 0 }}>FPS Estimator</h3>
      
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" }}>
        <label htmlFor="game-select" style={{ fontSize: "12px", color: "#a5a69d", fontWeight: "bold" }}>SELECT GAME</label>
        <select id="game-select" aria-label="Select Game for FPS Estimate" value={game} onChange={(e) => setGame(e.target.value)} 
                style={{ padding: "10px", background: "#090a08", color: "#f2f2e9", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "4px" }}>
          <option value="Cyberpunk 2077">Cyberpunk 2077 (Ultra)</option>
          <option value="Call of Duty: Warzone">Call of Duty: Warzone (High)</option>
          <option value="Valorant">Valorant (Competitive)</option>
          <option value="CS2">Counter-Strike 2 (High)</option>
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", textAlign: "center" }}>
        <div style={{ background: "#090a08", padding: "16px 8px", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.05)" }}>
          <span style={{ display: "block", fontSize: "10px", color: "#a5a69d", marginBottom: "4px" }}>1080p</span>
          <span style={{ color: "#d9ff70", fontSize: "20px", fontWeight: "900" }}>{fps1080}</span>
        </div>
        <div style={{ background: "#090a08", padding: "16px 8px", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.05)" }}>
          <span style={{ display: "block", fontSize: "10px", color: "#a5a69d", marginBottom: "4px" }}>1440p</span>
          <span style={{ color: "#d9ff70", fontSize: "20px", fontWeight: "900" }}>{fps1440}</span>
        </div>
        <div style={{ background: "#090a08", padding: "16px 8px", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.05)" }}>
          <span style={{ display: "block", fontSize: "10px", color: "#a5a69d", marginBottom: "4px" }}>4K</span>
          <span style={{ color: "#d9ff70", fontSize: "20px", fontWeight: "900" }}>{fps4k}</span>
        </div>
      </div>
    </div>
  );
}