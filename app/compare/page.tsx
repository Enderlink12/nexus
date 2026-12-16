"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BenchmarkDataset, BenchmarkCpu, BenchmarkGpu } from "../../lib/compatibility";

export default function ComparePage() {
  const [benchmarks, setBenchmarks] = useState<BenchmarkDataset | null>(null);
  const [type, setType] = useState<"cpu" | "gpu">("gpu");
  const [item1, setItem1] = useState("");
  const [item2, setItem2] = useState("");

  useEffect(() => {
    fetch("/data/hardware/benchmarks/hardware-benchmarks.json")
      .then(r => r.json())
      .then(d => {
         setBenchmarks(d);
         if (d.data.gpus.length > 1) {
           setItem1(d.data.gpus[0].name);
           setItem2(d.data.gpus[2].name);
         }
      })
      .catch(() => {});
  }, []);

  const handleTypeChange = (newType: "cpu" | "gpu") => {
    setType(newType);
    if (benchmarks) {
      const list = newType === "cpu" ? benchmarks.data.cpus : benchmarks.data.gpus;
      setItem1(list[0]?.name || "");
      setItem2(list[2]?.name || "");
    }
  };

  const list = benchmarks ? (type === "cpu" ? benchmarks.data.cpus : benchmarks.data.gpus) : [];
  const p1 = list.find((x: any) => x.name === item1);
  const p2 = list.find((x: any) => x.name === item2);

  return (
    <main className="games-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      

      <section className="games-hero" style={{ paddingBottom: "20px" }}>
        <div className="games-eyebrow"><span aria-hidden="true" /> THE BENCHMARK DATABASE</div>
        <h1>HEAD-TO-HEAD<br /><span>COMPARE.</span></h1>
        <p>Select two components to instantly compare benchmark scores and specifications.</p>

        <div style={{ marginTop: "30px", display: "flex", gap: "12px", justifyContent: "center" }}>
          <button onClick={() => handleTypeChange("gpu")} className="compat-share-btn" style={{ background: type === "gpu" ? "rgba(217,255,112,0.2)" : "", color: type === "gpu" ? "#d9ff70" : "#a5a69d", borderColor: type === "gpu" ? "rgba(217,255,112,0.4)" : "rgba(255,255,255,0.1)" }}>COMPARE GPUs</button>
          <button onClick={() => handleTypeChange("cpu")} className="compat-share-btn" style={{ background: type === "cpu" ? "rgba(217,255,112,0.2)" : "", color: type === "cpu" ? "#d9ff70" : "#a5a69d", borderColor: type === "cpu" ? "rgba(217,255,112,0.4)" : "rgba(255,255,255,0.1)" }}>COMPARE CPUs</button>
        </div>
      </section>

      <section className="compat-content" style={{ margin: "0 auto", padding: "0 24px 60px", maxWidth: "1200px", width: "100%" }}>
        {!benchmarks ? (
          <p style={{ color: "#a5a69d", textAlign: "center" }}>Loading benchmark dataset...</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
            <div style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.08)", padding: "24px", borderRadius: "12px" }}>
              <select value={item1} onChange={e => setItem1(e.target.value)} style={{ width: "100%", padding: "12px", background: "#10120f", color: "#f2f2e9", border: "1px solid rgba(255,255,255,0.16)", borderRadius: "8px", marginBottom: "20px" }}>
                {list.map((x: any) => <option key={x.name} value={x.name}>{x.name}</option>)}
              </select>
              {p1 && (
                <div>
                  <h2 style={{ fontSize: "24px", color: "#f2f2e9", margin: "0 0 4px" }}>{p1.name}</h2>
                  <span style={{ color: "#d9ff70", fontSize: "12px", fontWeight: "bold", letterSpacing: "1px" }}>{p1.brand.toUpperCase()} {type.toUpperCase()}</span>
                  <div style={{ margin: "30px 0", textAlign: "center", padding: "30px 0", background: "rgba(217,255,112,0.04)", borderRadius: "12px", border: "1px solid rgba(217,255,112,0.15)" }}>
                    <span style={{ display: "block", fontSize: "54px", fontWeight: "900", color: "#f2f2e9", lineHeight: "1" }}>{p1.performance_index}</span>
                    <span style={{ color: "#a5a69d", fontSize: "11px", fontWeight: "bold", letterSpacing: "1px", marginTop: "8px", display: "block" }}>PERFORMANCE SCORE</span>
                  </div>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "20px", display: "flex", flexDirection: "column", gap: "16px", fontSize: "14px" }}>
                    {type === "gpu" ? (
                      <>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>VRAM</span> <strong style={{ color: "#f2f2e9" }}>{(p1 as BenchmarkGpu).memory_size_gb} GB {(p1 as BenchmarkGpu).memory_type}</strong></div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>Release Year</span> <strong style={{ color: "#f2f2e9" }}>{p1.release_year}</strong></div>
                      </>
                    ) : (
                      <>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>Cores / Threads</span> <strong style={{ color: "#f2f2e9" }}>{(p1 as BenchmarkCpu).cores}C / {(p1 as BenchmarkCpu).threads}T</strong></div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>Single-Core Score</span> <strong style={{ color: "#f2f2e9" }}>{(p1 as BenchmarkCpu).single_core_index}</strong></div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>Release Year</span> <strong style={{ color: "#f2f2e9" }}>{p1.release_year}</strong></div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.08)", padding: "24px", borderRadius: "12px" }}>
              <select value={item2} onChange={e => setItem2(e.target.value)} style={{ width: "100%", padding: "12px", background: "#10120f", color: "#f2f2e9", border: "1px solid rgba(255,255,255,0.16)", borderRadius: "8px", marginBottom: "20px" }}>
                {list.map((x: any) => <option key={x.name} value={x.name}>{x.name}</option>)}
              </select>
              {p2 && (
                <div>
                  <h2 style={{ fontSize: "24px", color: "#f2f2e9", margin: "0 0 4px" }}>{p2.name}</h2>
                  <span style={{ color: "#d9ff70", fontSize: "12px", fontWeight: "bold", letterSpacing: "1px" }}>{p2.brand.toUpperCase()} {type.toUpperCase()}</span>
                  <div style={{ margin: "30px 0", textAlign: "center", padding: "30px 0", background: "rgba(217,255,112,0.04)", borderRadius: "12px", border: "1px solid rgba(217,255,112,0.15)" }}>
                    <span style={{ display: "block", fontSize: "54px", fontWeight: "900", color: "#f2f2e9", lineHeight: "1" }}>{p2.performance_index}</span>
                    <span style={{ color: "#a5a69d", fontSize: "11px", fontWeight: "bold", letterSpacing: "1px", marginTop: "8px", display: "block" }}>PERFORMANCE SCORE</span>
                  </div>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "20px", display: "flex", flexDirection: "column", gap: "16px", fontSize: "14px" }}>
                    {type === "gpu" ? (
                      <>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>VRAM</span> <strong style={{ color: "#f2f2e9" }}>{(p2 as BenchmarkGpu).memory_size_gb} GB {(p2 as BenchmarkGpu).memory_type}</strong></div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>Release Year</span> <strong style={{ color: "#f2f2e9" }}>{p2.release_year}</strong></div>
                      </>
                    ) : (
                      <>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>Cores / Threads</span> <strong style={{ color: "#f2f2e9" }}>{(p2 as BenchmarkCpu).cores}C / {(p2 as BenchmarkCpu).threads}T</strong></div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>Single-Core Score</span> <strong style={{ color: "#f2f2e9" }}>{(p2 as BenchmarkCpu).single_core_index}</strong></div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#a5a69d" }}>Release Year</span> <strong style={{ color: "#f2f2e9" }}>{p2.release_year}</strong></div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
      <footer className="games-footer" style={{ marginTop: "auto" }}>
        <Link href="/" className="games-logo">NEXUS<span>.</span></Link>
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#a5a69d" }}>
          <Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link>
          <Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms</Link>
          <Link href="/disclosure" style={{ color: "inherit", textDecoration: "none" }}>Disclosure</Link>
        </div>
      </footer>
    </main>
  );
}