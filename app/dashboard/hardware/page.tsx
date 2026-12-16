"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

type CpuEntry = [string, string, string, number, number, number, string | null];
type GpuEntry = [string, string, string, number, number];

export default function HardwarePage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [userId, setUserId] = useState("");
  const [cpus, setCpus] = useState<CpuEntry[]>([]);
  const [gpus, setGpus] = useState<GpuEntry[]>([]);
  const [cpuSelected, setCpuSelected] = useState(false);
  const [gpuSelected, setGpuSelected] = useState(false);

  const [hardware, setHardware] = useState({
    cpu: "",
    gpu: "",
    ram: "",
    storage: "",
    operating_system: "Windows 11",
  });

  useEffect(() => {
    async function loadPage() {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/account");
        return;
      }

      setUserId(session.user.id);

      const { data, error } = await supabase
        .from("hardware_profiles")
        .select("*")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (error) {
        setMessage("Couldn't load your hardware profile.");
      } else if (data) {
        setHardware({
          cpu: data.cpu || "",
          gpu: data.gpu || "",
          ram: data.ram || "",
          storage: data.storage || "",
          operating_system: data.operating_system || "Windows 11",
        });
      }

      try {
        const [cpuResponse, gpuResponse] = await Promise.all([
          fetch("/data/hardware/cpus.json"),
          fetch("/data/hardware/gpus.json"),
        ]);

        if (!cpuResponse.ok || !gpuResponse.ok) {
          throw new Error("Could not load hardware catalogues.");
        }

        const cpuData = await cpuResponse.json();
        const gpuData = await gpuResponse.json();

        setCpus(cpuData.rows as CpuEntry[]);
        setGpus(gpuData.rows as GpuEntry[]);
      } catch {
        setMessage("Hardware catalogues could not load. You can still enter your hardware manually.");
      }

      setLoading(false);
    }

    loadPage();
  }, [router]);

  function updateField(field: keyof typeof hardware, value: string) {
    setHardware((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  const filteredCpus = !cpuSelected && hardware.cpu.trim().length >= 2
    ? cpus.filter((cpu) =>
        cpu[1].toLowerCase().includes(hardware.cpu.toLowerCase())
      ).slice(0, 8)
    : [];

  const selectedGpu = gpuSelected
    ? gpus.find((gpu) => gpu[1] === hardware.gpu)
    : undefined;
  const selectedCpu = cpuSelected
    ? cpus.find((cpu) => cpu[1] === hardware.cpu)
    : undefined;
  const filteredGpus = !gpuSelected && hardware.gpu.trim().length >= 2
    ? gpus.filter((gpu) =>
        gpu[1].toLowerCase().includes(hardware.gpu.toLowerCase())
      ).slice(0, 8)
    : [];

  async function saveHardware(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const { error } = await supabase
      .from("hardware_profiles")
      .upsert(
        {
          user_id: userId,
          ...hardware,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      );

    if (error) {
      setMessage("Couldn't save your setup: " + error.message);
    } else {
      setMessage("Your hardware setup has been saved successfully.");
    }

    setSaving(false);
  }

  if (loading) {
    return <main className="hardware-loading">Loading your setup...</main>;
  }

  return (
    <main className="hardware-page">
      <nav className="hardware-nav">
        <a href="/" className="hardware-logo">NEXUS<span>.</span></a>
        <a href="/dashboard" className="hardware-back"><span aria-hidden="true">←</span> Dashboard</a>
      </nav>

      <section className="hardware-content">
        <p className="hardware-eyebrow">YOUR GAMING CONFIGURATION</p>
        <h1>My <span>hardware.</span></h1>
        <p className="hardware-intro">
          Tell Nexus what's inside your PC. We'll use your specifications
          to help you understand which games your setup can handle.
        </p>

        <div className="hardware-catalogue-stats">
          <div className="hardware-catalogue-stat">
            <strong>6,437+</strong>
            <span>PROCESSORS</span>
          </div>
          <div className="hardware-catalogue-stat">
            <strong>2,864+</strong>
            <span>GRAPHICS CARDS</span>
          </div>
          <div className="hardware-catalogue-stat">
            <strong>9,301+</strong>
            <span>HARDWARE ENTRIES</span>
          </div>
          <p>And growing. Our hardware catalogue can expand with new models over time.</p>
        </div>
        <section className="hardware-help">
          <div className="hardware-help-heading">
            <span>?</span>
            <div>
              <p className="hardware-eyebrow">NEED HELP?</p>
              <h2>How to find your specifications</h2>
            </div>
          </div>

          <div className="hardware-help-item">
            <strong>01 — CPU & RAM</strong>
            <p>Press Ctrl + Shift + Esc, open Performance, then select CPU or Memory.</p>
          </div>

          <div className="hardware-help-item">
            <strong>02 — GPU</strong>
            <p>In Task Manager, open Performance and select GPU 0. Your graphics card name appears at the top.</p>
          </div>

          <div className="hardware-help-item">
            <strong>03 — STORAGE</strong>
            <p>In Task Manager, open Performance and select Disk. Check its capacity and type.</p>
          </div>

          <div className="hardware-help-item">
            <strong>04 — WINDOWS VERSION</strong>
            <p>Press Windows + R, type winver and press Enter.</p>
          </div>

          <div className="hardware-help-tip">
            TIP: You can also run a PC specification command in PowerShell if you need help finding everything.
          </div>
        </section>

        <form className="hardware-form" onSubmit={saveHardware}>
          <div className="hardware-form-heading">
            <div>
              <p className="hardware-eyebrow">SYSTEM DETAILS</p>
              <h2>PC specifications</h2>
            </div>
            <span className="hardware-step">01 — 05</span>
          </div>
<div className="hardware-autocomplete">
            <label className="hardware-field">
              <span>PROCESSOR (CPU)</span>
              <input
                value={hardware.cpu}
                onChange={(e) => { updateField("cpu", e.target.value); setCpuSelected(false); }}
                placeholder="Search e.g. AMD Ryzen 5 5600X"
                autoComplete="off"
              />
            </label>

            {filteredCpus.length > 0 && (
              <div className="compat-search-results">
                {filteredCpus.map((cpu) => (
                  <button
                    type="button"
                    className="compat-search-result"
                    key={cpu[0]}
                    onClick={() => { updateField("cpu", cpu[1]); setCpuSelected(true); }}
                  >
                    <strong>{cpu[1]}</strong>
                    <span>{cpu[2].toUpperCase()} · {cpu[3]} · {cpu[4]} cores / {cpu[5]} threads</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          {selectedCpu && (
            <div className="hardware-gpu-details">
              <div className="hardware-gpu-details-heading">
                <span>PROCESSOR SPECIFICATIONS</span>
                <span className="hardware-gpu-tag">CATALOGUED</span>
              </div>
              <h3>{selectedCpu[1]}</h3>
              <div className="hardware-gpu-details-grid">
                <div><span>MANUFACTURER</span><strong>{selectedCpu[2].toUpperCase()}</strong></div>
                <div><span>RELEASE YEAR</span><strong>{selectedCpu[3] || "Unknown"}</strong></div>
                <div><span>PHYSICAL CORES</span><strong>{selectedCpu[4]}</strong></div>
                <div><span>THREADS</span><strong>{selectedCpu[5]}</strong></div>
              </div>
            </div>
          )}
<div className="hardware-autocomplete">
            <label className="hardware-field">
              <span>GRAPHICS CARD (GPU)</span>
              <input
                value={hardware.gpu}
                onChange={(e) => { updateField("gpu", e.target.value); setGpuSelected(false); }}
                placeholder="Search e.g. NVIDIA GeForce RTX 4070"
                autoComplete="off"
              />
            </label>

            {filteredGpus.length > 0 && (
              <div className="compat-search-results">
                {filteredGpus.map((gpu) => (
                  <button
                    type="button"
                    className="compat-search-result"
                    key={gpu[0]}
                    onClick={() => { updateField("gpu", gpu[1]); setGpuSelected(true); }}
                  >
                    <strong>{gpu[1]}</strong>
                    <span>{gpu[2].toUpperCase()} · {gpu[3]} · {gpu[4]} GB VRAM</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {selectedGpu && (
            <div className="hardware-gpu-details">
              <div className="hardware-gpu-details-heading">
                <span>GRAPHICS CARD DETAILS</span>
                <span className="hardware-gpu-tag">CATALOGUED</span>
              </div>
              <h3>{selectedGpu[1]}</h3>
              <div className="hardware-gpu-details-grid">
                <div><span>MANUFACTURER</span><strong>{selectedGpu[2].toUpperCase()}</strong></div>
                <div><span>RELEASE YEAR</span><strong>{selectedGpu[3] || "Unknown"}</strong></div>
                <div><span>VIDEO MEMORY</span><strong>{selectedGpu[4]} GB VRAM</strong></div>
              </div>
            </div>
          )}
          <label className="hardware-field">
            <span>MEMORY (RAM)</span>
            <select
              value={hardware.ram}
              onChange={(e) => updateField("ram", e.target.value)}
            >
              <option value="">Select RAM capacity</option>
              {[
                "4 GB DDR3", "8 GB DDR3", "16 GB DDR3",
                "4 GB DDR4", "8 GB DDR4", "16 GB DDR4", "32 GB DDR4", "64 GB DDR4", "128 GB DDR4",
                "8 GB DDR5", "16 GB DDR5", "24 GB DDR5", "32 GB DDR5", "48 GB DDR5", "64 GB DDR5", "96 GB DDR5", "128 GB DDR5", "256 GB DDR5",
                "Other / Not sure"
              ].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>

          {hardware.ram && hardware.ram !== "Other / Not sure" && (
            <div className="hardware-gpu-details">
              <div className="hardware-gpu-details-heading">
                <span>MEMORY DETAILS</span>
                <span className="hardware-gpu-tag">DETECTED FROM SELECTION</span>
              </div>
              <div className="hardware-gpu-details-grid">
                <div><span>CAPACITY</span><strong>{hardware.ram.match(/\d+/)?.[0]} GB</strong></div>
                <div><span>GENERATION</span><strong>{hardware.ram.match(/DDR\d+/)?.[0] || "Unknown"}</strong></div>
              </div>
            </div>
          )}
          <label className="hardware-field">
            <span>STORAGE</span>
            <select
              value={hardware.storage}
              onChange={(e) => updateField("storage", e.target.value)}
            >
              <option value="">Select storage</option>
              {[
                "128 GB HDD", "256 GB HDD", "500 GB HDD", "1 TB HDD", "2 TB HDD", "4 TB HDD",
                "128 GB SATA SSD", "256 GB SATA SSD", "500 GB SATA SSD", "1 TB SATA SSD", "2 TB SATA SSD", "4 TB SATA SSD",
                "256 GB NVMe SSD", "500 GB NVMe SSD", "1 TB NVMe SSD", "2 TB NVMe SSD", "4 TB NVMe SSD", "8 TB NVMe SSD",
                "Other / Not sure"
              ].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>

          {hardware.storage && hardware.storage !== "Other / Not sure" && (
            <div className="hardware-gpu-details">
              <div className="hardware-gpu-details-heading">
                <span>STORAGE DETAILS</span>
                <span className="hardware-gpu-tag">DETECTED FROM SELECTION</span>
              </div>
              <div className="hardware-gpu-details-grid">
                <div><span>CAPACITY</span><strong>{hardware.storage.match(/[\d.]+\s*(?:GB|TB)/)?.[0] || "Unknown"}</strong></div>
                <div><span>DRIVE TYPE</span><strong>{hardware.storage.replace(/^[\d.]+\s*(?:GB|TB)\s*/, "")}</strong></div>
              </div>
            </div>
          )}
          <label className="hardware-field">
            <span>OPERATING SYSTEM</span>
            <select
              value={hardware.operating_system}
              onChange={(e) => updateField("operating_system", e.target.value)}
            >
              <option>Windows 11</option>
              <option>Windows 10</option>
              <option>Linux</option>
              <option>macOS</option>
              <option>Other</option>
            </select>
          </label>

          {message && (
            <p className="hardware-message" role="status">{message}</p>
          )}

          <button className="hardware-save" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save my hardware"}
            <span aria-hidden="true">↗</span>
          </button>
        </form>

        <div className="hardware-note">
          <span>✳</span>
          <p>
            Your specifications are saved privately to your Nexus account.
            You can return anytime to update your setup.
          </p>
        </div>
      </section>
    </main>
  );
}












