"use client";
import { useState } from "react";
import PsuCalculator from "../../components/PsuCalculator";
import FpsEstimator from "../../components/FpsEstimator";

export default function BuilderPage() {
  const [cpu, setCpu] = useState("AMD Ryzen 5 7600X");
  const [gpu, setGpu] = useState("NVIDIA RTX 4070 Super");
  const [ram, setRam] = useState("32GB DDR5-6000");

  return (
    <main style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px" }}>
      <h1 style={{ fontSize: "48px", fontWeight: 900, color: "#f2f2e9", marginBottom: "8px" }}>NEXUS BUILDER</h1>
      <p style={{ color: "#a5a69d", fontSize: "18px", marginBottom: "40px" }}>Plan your next rig, calculate bottlenecks, and estimate performance.</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "32px" }}>
        {/* LEFT COLUMN: Hardware Selection */}
        <section aria-labelledby="hardware-config">
          <h2 id="hardware-config" style={{ color: "#d9ff70", fontSize: "20px", marginBottom: "20px" }}>1. Hardware Configuration</h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="cpu-select" style={{ fontSize: "12px", color: "#a5a69d", fontWeight: "bold" }}>PROCESSOR (CPU)</label>
              <select id="cpu-select" aria-label="Select Processor" value={cpu} onChange={(e) => setCpu(e.target.value)} style={{ padding: "12px", background: "rgba(255,255,255,0.05)", color: "#f2f2e9", border: "none", borderRadius: "4px" }}>
                <option value="AMD Ryzen 5 7600X">AMD Ryzen 5 7600X</option>
                <option value="AMD Ryzen 7 7800X3D">AMD Ryzen 7 7800X3D</option>
                <option value="Intel Core i5-13600K">Intel Core i5-13600K</option>
                <option value="Intel Core i9-14900K">Intel Core i9-14900K</option>
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="gpu-select" style={{ fontSize: "12px", color: "#a5a69d", fontWeight: "bold" }}>GRAPHICS CARD (GPU)</label>
              <select id="gpu-select" aria-label="Select Graphics Card" value={gpu} onChange={(e) => setGpu(e.target.value)} style={{ padding: "12px", background: "rgba(255,255,255,0.05)", color: "#f2f2e9", border: "none", borderRadius: "4px" }}>
                <option value="NVIDIA RTX 4060">NVIDIA RTX 4060</option>
                <option value="NVIDIA RTX 4070 Super">NVIDIA RTX 4070 Super</option>
                <option value="NVIDIA RTX 4080 Super">NVIDIA RTX 4080 Super</option>
                <option value="NVIDIA RTX 4090">NVIDIA RTX 4090</option>
                <option value="AMD Radeon RX 7800 XT">AMD Radeon RX 7800 XT</option>
                <option value="AMD Radeon RX 7900 XTX">AMD Radeon RX 7900 XTX</option>
              </select>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="ram-select" style={{ fontSize: "12px", color: "#a5a69d", fontWeight: "bold" }}>MEMORY (RAM)</label>
              <select id="ram-select" aria-label="Select Memory" value={ram} onChange={(e) => setRam(e.target.value)} style={{ padding: "12px", background: "rgba(255,255,255,0.05)", color: "#f2f2e9", border: "none", borderRadius: "4px" }}>
                <option value="16GB DDR5-5200">16GB DDR5-5200</option>
                <option value="32GB DDR5-6000">32GB DDR5-6000 (Recommended)</option>
                <option value="64GB DDR5-6000">64GB DDR5-6000</option>
              </select>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Performance & Power Engines */}
        <section aria-labelledby="performance-metrics">
          <h2 id="performance-metrics" style={{ color: "#d9ff70", fontSize: "20px", marginBottom: "20px" }}>2. Analytics & Performance</h2>
          <PsuCalculator cpu={cpu} gpu={gpu} />
          <FpsEstimator cpu={cpu} gpu={gpu} />
        </section>
      </div>
    </main>
  );
}