export type CpuBrand = "AMD" | "Intel";
export type GpuBrand = "NVIDIA" | "AMD" | "Intel";
export type CpuSocket = "AM4" | "AM5" | "LGA 1700" | "LGA 1851";
export type MemoryType = "DDR4" | "DDR5";
export type FormFactor = "Mini-ITX" | "Micro-ATX" | "ATX";

export interface CpuPart {
  name: string;
  brand: CpuBrand;
  socket: CpuSocket;
  memorySupport: MemoryType[];
  coresThreads: string;
  /** Max turbo / peak package power where published, or rated TDP on AM4. */
  powerWatts: number;
  /** Internal relative weight for illustrative FPS scaling only. */
  gamingWeight: number;
  highHeat?: boolean;
}

export interface GpuPart {
  name: string;
  brand: GpuBrand;
  vramGb: number;
  memoryGen: string;
  powerWatts: number;
  /** Official or PSU-maker minimum system PSU recommendation where verified. */
  minRecommendedPsu?: number;
  /** Tom's Hardware Nov 2026 relative raster FPS baseline for illustrative scaling. */
  raster1080: number;
  raster1440: number;
  raster4k: number;
  atx3Recommended?: boolean;
  uses12vConnector?: boolean;
}

export interface RamPart {
  name: string;
  label: string;
  memoryType: MemoryType;
  capacityGb: number;
}

export interface MotherboardPart {
  name: string;
  socket: CpuSocket;
  memoryType: MemoryType;
  formFactor: FormFactor;
}

export interface StoragePart {
  name: string;
  tier: string;
}

export interface CoolerPart {
  name: string;
  rating: "basic" | "mid" | "high";
}

export interface PsuPart {
  name: string;
  watts: number;
  atx31: boolean;
}

export interface CasePart {
  name: string;
  supportedFormFactors: FormFactor[];
}

export interface FullBuildSelection {
  cpu: string;
  gpu: string;
  ram: string;
  motherboard: string;
  storage: string;
  cooler: string;
  psu: string;
  pcCase: string;
}

export interface CompatibilityNotice {
  id: string;
  severity: "error" | "warning" | "ok";
  title: string;
  detail: string;
}

export const CPU_PARTS: CpuPart[] = [
  // AMD AM4
  {
    name: "AMD Ryzen 5 5600",
    brand: "AMD",
    socket: "AM4",
    memorySupport: ["DDR4"],
    coresThreads: "6C / 12T",
    powerWatts: 65,
    gamingWeight: 0.84,
  },
  {
    name: "AMD Ryzen 7 5700X3D",
    brand: "AMD",
    socket: "AM4",
    memorySupport: ["DDR4"],
    coresThreads: "8C / 16T",
    powerWatts: 105,
    gamingWeight: 0.96,
  },
  // AMD AM5
  {
    name: "AMD Ryzen 5 7600X",
    brand: "AMD",
    socket: "AM5",
    memorySupport: ["DDR5"],
    coresThreads: "6C / 12T",
    powerWatts: 142,
    gamingWeight: 0.97,
  },
  {
    name: "AMD Ryzen 5 9600X",
    brand: "AMD",
    socket: "AM5",
    memorySupport: ["DDR5"],
    coresThreads: "6C / 12T",
    powerWatts: 88,
    gamingWeight: 1.0,
  },
  {
    name: "AMD Ryzen 7 7800X3D",
    brand: "AMD",
    socket: "AM5",
    memorySupport: ["DDR5"],
    coresThreads: "8C / 16T",
    powerWatts: 162,
    gamingWeight: 1.1,
  },
  {
    name: "AMD Ryzen 7 9800X3D",
    brand: "AMD",
    socket: "AM5",
    memorySupport: ["DDR5"],
    coresThreads: "8C / 16T",
    powerWatts: 162,
    gamingWeight: 1.16,
  },
  {
    name: "AMD Ryzen 9 9950X3D",
    brand: "AMD",
    socket: "AM5",
    memorySupport: ["DDR5"],
    coresThreads: "16C / 32T",
    powerWatts: 230,
    gamingWeight: 1.15,
    highHeat: true,
  },
  // Intel LGA 1700
  {
    name: "Intel Core i5-13600K",
    brand: "Intel",
    socket: "LGA 1700",
    memorySupport: ["DDR4", "DDR5"],
    coresThreads: "14C / 20T",
    powerWatts: 181,
    gamingWeight: 0.99,
  },
  {
    name: "Intel Core i5-14600K",
    brand: "Intel",
    socket: "LGA 1700",
    memorySupport: ["DDR4", "DDR5"],
    coresThreads: "14C / 20T",
    powerWatts: 181,
    gamingWeight: 1.01,
  },
  {
    name: "Intel Core i7-14700K",
    brand: "Intel",
    socket: "LGA 1700",
    memorySupport: ["DDR4", "DDR5"],
    coresThreads: "20C / 28T",
    powerWatts: 253,
    gamingWeight: 1.04,
    highHeat: true,
  },
  {
    name: "Intel Core i9-14900K",
    brand: "Intel",
    socket: "LGA 1700",
    memorySupport: ["DDR4", "DDR5"],
    coresThreads: "24C / 32T",
    powerWatts: 253,
    gamingWeight: 1.06,
    highHeat: true,
  },
  // Intel LGA 1851 (Core Ultra Series 2)
  {
    name: "Intel Core Ultra 5 245K",
    brand: "Intel",
    socket: "LGA 1851",
    memorySupport: ["DDR5"],
    coresThreads: "14C / 14T",
    powerWatts: 159,
    gamingWeight: 0.97,
  },
  {
    name: "Intel Core Ultra 7 265K",
    brand: "Intel",
    socket: "LGA 1851",
    memorySupport: ["DDR5"],
    coresThreads: "20C / 20T",
    powerWatts: 250,
    gamingWeight: 0.99,
    highHeat: true,
  },
  {
    name: "Intel Core Ultra 9 285K",
    brand: "Intel",
    socket: "LGA 1851",
    memorySupport: ["DDR5"],
    coresThreads: "24C / 24T",
    powerWatts: 250,
    gamingWeight: 1.01,
    highHeat: true,
  },
];

export const GPU_PARTS: GpuPart[] = [
  // NVIDIA RTX 50 Series
  {
    name: "NVIDIA RTX 5090",
    brand: "NVIDIA",
    vramGb: 32,
    memoryGen: "GDDR7",
    powerWatts: 575,
    raster1080: 203.8,
    raster1440: 167.3,
    raster4k: 110.8,
    atx3Recommended: true,
    uses12vConnector: true,
  },
  {
    name: "NVIDIA RTX 5080",
    brand: "NVIDIA",
    vramGb: 16,
    memoryGen: "GDDR7",
    powerWatts: 360,
    raster1080: 166.9,
    raster1440: 128.3,
    raster4k: 77.4,
    atx3Recommended: true,
    uses12vConnector: true,
  },
  {
    name: "NVIDIA RTX 5070 Ti",
    brand: "NVIDIA",
    vramGb: 16,
    memoryGen: "GDDR7",
    powerWatts: 300,
    raster1080: 155.4,
    raster1440: 116.8,
    raster4k: 68.6,
    uses12vConnector: true,
  },
  {
    name: "NVIDIA RTX 5070",
    brand: "NVIDIA",
    vramGb: 12,
    memoryGen: "GDDR7",
    powerWatts: 250,
    minRecommendedPsu: 650,
    raster1080: 132.6,
    raster1440: 96.4,
    raster4k: 54.3,
    uses12vConnector: true,
  },
  {
    name: "NVIDIA RTX 5060 Ti 16GB",
    brand: "NVIDIA",
    vramGb: 16,
    memoryGen: "GDDR7",
    powerWatts: 180,
    minRecommendedPsu: 600,
    raster1080: 105.2,
    raster1440: 73.4,
    raster4k: 40.2,
  },
  {
    name: "NVIDIA RTX 5060 Ti 8GB",
    brand: "NVIDIA",
    vramGb: 8,
    memoryGen: "GDDR7",
    powerWatts: 180,
    minRecommendedPsu: 600,
    raster1080: 100.4,
    raster1440: 68.6,
    raster4k: 28.1,
  },
  {
    name: "NVIDIA RTX 5060",
    brand: "NVIDIA",
    vramGb: 8,
    memoryGen: "GDDR7",
    powerWatts: 145,
    minRecommendedPsu: 550,
    raster1080: 88.5,
    raster1440: 59.8,
    raster4k: 21.8,
  },
  // NVIDIA RTX 40 Series
  {
    name: "NVIDIA RTX 4090",
    brand: "NVIDIA",
    vramGb: 24,
    memoryGen: "GDDR6X",
    powerWatts: 450,
    raster1080: 183.6,
    raster1440: 143.4,
    raster4k: 89.1,
    atx3Recommended: true,
  },
  {
    name: "NVIDIA RTX 4080 Super",
    brand: "NVIDIA",
    vramGb: 16,
    memoryGen: "GDDR6X",
    powerWatts: 320,
    raster1080: 158.9,
    raster1440: 118.6,
    raster4k: 69.4,
    atx3Recommended: true,
  },
  {
    name: "NVIDIA RTX 4070 Ti Super",
    brand: "NVIDIA",
    vramGb: 16,
    memoryGen: "GDDR6X",
    powerWatts: 285,
    raster1080: 141.2,
    raster1440: 104.0,
    raster4k: 58.5,
    atx3Recommended: true,
  },
  {
    name: "NVIDIA RTX 4070 Super",
    brand: "NVIDIA",
    vramGb: 12,
    memoryGen: "GDDR6X",
    powerWatts: 220,
    minRecommendedPsu: 650,
    raster1080: 126.7,
    raster1440: 91.2,
    raster4k: 49.2,
  },
  {
    name: "NVIDIA RTX 4060 Ti 16GB",
    brand: "NVIDIA",
    vramGb: 16,
    memoryGen: "GDDR6",
    powerWatts: 165,
    minRecommendedPsu: 550,
    raster1080: 89.3,
    raster1440: 60.5,
    raster4k: 31.3,
  },
  {
    name: "NVIDIA RTX 4060 Ti 8GB",
    brand: "NVIDIA",
    vramGb: 8,
    memoryGen: "GDDR6",
    powerWatts: 160,
    minRecommendedPsu: 550,
    raster1080: 88.0,
    raster1440: 58.9,
    raster4k: 23.9,
  },
  {
    name: "NVIDIA RTX 4060",
    brand: "NVIDIA",
    vramGb: 8,
    memoryGen: "GDDR6",
    powerWatts: 115,
    minRecommendedPsu: 550,
    raster1080: 71.5,
    raster1440: 47.6,
    raster4k: 17.4,
  },
  // AMD Radeon RX 9000 Series
  {
    name: "AMD Radeon RX 9070 XT",
    brand: "AMD",
    vramGb: 16,
    memoryGen: "GDDR6",
    powerWatts: 304,
    raster1080: 156.6,
    raster1440: 116.5,
    raster4k: 65.8,
  },
  {
    name: "AMD Radeon RX 9070",
    brand: "AMD",
    vramGb: 16,
    memoryGen: "GDDR6",
    powerWatts: 220,
    minRecommendedPsu: 650,
    raster1080: 140.9,
    raster1440: 104.0,
    raster4k: 57.7,
  },
  // AMD Radeon RX 7000 Series
  {
    name: "AMD Radeon RX 7900 XTX",
    brand: "AMD",
    vramGb: 24,
    memoryGen: "GDDR6",
    powerWatts: 355,
    minRecommendedPsu: 800,
    raster1080: 161.5,
    raster1440: 122.3,
    raster4k: 70.6,
  },
  {
    name: "AMD Radeon RX 7900 XT",
    brand: "AMD",
    vramGb: 20,
    memoryGen: "GDDR6",
    powerWatts: 315,
    minRecommendedPsu: 750,
    raster1080: 145.4,
    raster1440: 108.0,
    raster4k: 59.8,
  },
  {
    name: "AMD Radeon RX 7800 XT",
    brand: "AMD",
    vramGb: 16,
    memoryGen: "GDDR6",
    powerWatts: 263,
    minRecommendedPsu: 700,
    raster1080: 118.4,
    raster1440: 84.7,
    raster4k: 45.1,
  },
  {
    name: "AMD Radeon RX 7700 XT",
    brand: "AMD",
    vramGb: 12,
    memoryGen: "GDDR6",
    powerWatts: 245,
    minRecommendedPsu: 650,
    raster1080: 102.9,
    raster1440: 72.7,
    raster4k: 38.0,
  },
  // Intel Arc
  {
    name: "Intel Arc B580",
    brand: "Intel",
    vramGb: 12,
    memoryGen: "GDDR6",
    powerWatts: 190,
    minRecommendedPsu: 600,
    raster1080: 71.5,
    raster1440: 50.7,
    raster4k: 27.6,
  },
];

export const RAM_PARTS: RamPart[] = [
  { name: "16GB DDR4-3200", label: "16GB DDR4-3200", memoryType: "DDR4", capacityGb: 16 },
  { name: "32GB DDR4-3600", label: "32GB DDR4-3600", memoryType: "DDR4", capacityGb: 32 },
  { name: "64GB DDR4-3600", label: "64GB DDR4-3600", memoryType: "DDR4", capacityGb: 64 },
  { name: "16GB DDR5-5200", label: "16GB DDR5-5200", memoryType: "DDR5", capacityGb: 16 },
  { name: "32GB DDR5-5600", label: "32GB DDR5-5600", memoryType: "DDR5", capacityGb: 32 },
  { name: "32GB DDR5-6000", label: "32GB DDR5-6000 (Recommended)", memoryType: "DDR5", capacityGb: 32 },
  { name: "32GB DDR5-6400", label: "32GB DDR5-6400", memoryType: "DDR5", capacityGb: 32 },
  { name: "64GB DDR5-6000", label: "64GB DDR5-6000", memoryType: "DDR5", capacityGb: 64 },
  { name: "64GB DDR5-6400", label: "64GB DDR5-6400", memoryType: "DDR5", capacityGb: 64 },
  { name: "96GB DDR5-6000", label: "96GB DDR5-6000", memoryType: "DDR5", capacityGb: 96 },
];

export const MOTHERBOARD_PARTS: MotherboardPart[] = [
  { name: "B550 ATX (AM4 · DDR4)", socket: "AM4", memoryType: "DDR4", formFactor: "ATX" },
  { name: "B550 mATX (AM4 · DDR4)", socket: "AM4", memoryType: "DDR4", formFactor: "Micro-ATX" },
  { name: "B650 mATX (AM5 · DDR5)", socket: "AM5", memoryType: "DDR5", formFactor: "Micro-ATX" },
  { name: "B650 ATX (AM5 · DDR5)", socket: "AM5", memoryType: "DDR5", formFactor: "ATX" },
  { name: "B850 ATX (AM5 · DDR5)", socket: "AM5", memoryType: "DDR5", formFactor: "ATX" },
  { name: "X870 ATX (AM5 · DDR5)", socket: "AM5", memoryType: "DDR5", formFactor: "ATX" },
  { name: "B650I Mini-ITX (AM5 · DDR5)", socket: "AM5", memoryType: "DDR5", formFactor: "Mini-ITX" },
  { name: "B760 mATX (LGA 1700 · DDR4)", socket: "LGA 1700", memoryType: "DDR4", formFactor: "Micro-ATX" },
  { name: "B760 ATX (LGA 1700 · DDR5)", socket: "LGA 1700", memoryType: "DDR5", formFactor: "ATX" },
  { name: "Z790 ATX (LGA 1700 · DDR5)", socket: "LGA 1700", memoryType: "DDR5", formFactor: "ATX" },
  { name: "B860 mATX (LGA 1851 · DDR5)", socket: "LGA 1851", memoryType: "DDR5", formFactor: "Micro-ATX" },
  { name: "Z890 ATX (LGA 1851 · DDR5)", socket: "LGA 1851", memoryType: "DDR5", formFactor: "ATX" },
];

export const STORAGE_PARTS: StoragePart[] = [
  { name: "500GB PCIe 4.0 NVMe SSD", tier: "Entry" },
  { name: "1TB PCIe 4.0 NVMe SSD", tier: "Mainstream" },
  { name: "2TB PCIe 4.0 NVMe SSD", tier: "Recommended" },
  { name: "4TB PCIe 4.0 NVMe SSD", tier: "Large Library" },
  { name: "2TB PCIe 5.0 NVMe SSD", tier: "High Speed" },
  { name: "2TB SATA SSD", tier: "Secondary" },
  { name: "4TB HDD (Bulk Storage)", tier: "Archive" },
];

export const COOLER_PARTS: CoolerPart[] = [
  { name: "Stock / Basic Air Cooler", rating: "basic" },
  { name: "Single-Tower Air Cooler (120mm)", rating: "basic" },
  { name: "Dual-Tower Air Cooler", rating: "mid" },
  { name: "240mm AIO Liquid Cooler", rating: "mid" },
  { name: "280mm AIO Liquid Cooler", rating: "high" },
  { name: "360mm AIO Liquid Cooler", rating: "high" },
];

export const PSU_PARTS: PsuPart[] = [
  { name: "550W 80+ Bronze", watts: 550, atx31: false },
  { name: "650W 80+ Gold", watts: 650, atx31: false },
  { name: "750W 80+ Gold", watts: 750, atx31: false },
  { name: "850W 80+ Gold", watts: 850, atx31: false },
  { name: "1000W 80+ Gold (ATX 3.1)", watts: 1000, atx31: true },
  { name: "1200W 80+ Platinum (ATX 3.1)", watts: 1200, atx31: true },
  { name: "1350W 80+ Platinum (ATX 3.1)", watts: 1350, atx31: true },
];

export const CASE_PARTS: CasePart[] = [
  { name: "Mini-ITX Compact Case", supportedFormFactors: ["Mini-ITX"] },
  { name: "Micro-ATX Tower", supportedFormFactors: ["Mini-ITX", "Micro-ATX"] },
  { name: "ATX Mid-Tower (Airflow)", supportedFormFactors: ["Mini-ITX", "Micro-ATX", "ATX"] },
  { name: "Dual-Chamber Showcase (ATX)", supportedFormFactors: ["Mini-ITX", "Micro-ATX", "ATX"] },
  { name: "ATX Full-Tower", supportedFormFactors: ["Mini-ITX", "Micro-ATX", "ATX"] },
];

export const DEFAULT_FULL_BUILD: FullBuildSelection = {
  cpu: "AMD Ryzen 5 7600X",
  gpu: "AMD Radeon RX 9070",
  ram: "32GB DDR5-6000",
  motherboard: "B650 ATX (AM5 · DDR5)",
  storage: "2TB PCIe 4.0 NVMe SSD",
  cooler: "Dual-Tower Air Cooler",
  psu: "750W 80+ Gold",
  pcCase: "ATX Mid-Tower (Airflow)",
};

export const findCpuPart = (name: string) => CPU_PARTS.find((p) => p.name === name);
export const findGpuPart = (name: string) => GPU_PARTS.find((p) => p.name === name);
export const findRamPart = (name: string) => RAM_PARTS.find((p) => p.name === name);
export const findMotherboardPart = (name: string) =>
  MOTHERBOARD_PARTS.find((p) => p.name === name);
export const findStoragePart = (name: string) =>
  STORAGE_PARTS.find((p) => p.name === name);
export const findCoolerPart = (name: string) => COOLER_PARTS.find((p) => p.name === name);
export const findPsuPart = (name: string) => PSU_PARTS.find((p) => p.name === name);
export const findCasePart = (name: string) => CASE_PARTS.find((p) => p.name === name);

export function calculatePsuEstimate(cpuName: string, gpuName: string) {
  const cpuPart = findCpuPart(cpuName);
  const gpuPart = findGpuPart(gpuName);

  // Fallback heuristics keep legacy string callers working safely
  let cpuWatts = cpuPart?.powerWatts ?? 105;
  if (!cpuPart) {
    if (cpuName.includes("i9") || cpuName.includes("Ryzen 9")) cpuWatts = 170;
    else if (cpuName.includes("i7") || cpuName.includes("Ryzen 7")) cpuWatts = 120;
    else if (cpuName.includes("i3") || cpuName.includes("Ryzen 3")) cpuWatts = 65;
  }

  let gpuWatts = gpuPart?.powerWatts ?? 200;
  if (!gpuPart) {
    if (gpuName.includes("5090")) gpuWatts = 575;
    else if (gpuName.includes("4090")) gpuWatts = 450;
    else if (gpuName.includes("4080") || gpuName.includes("7900 XTX")) gpuWatts = 320;
    else if (gpuName.includes("4070") || gpuName.includes("7800")) gpuWatts = 250;
    else if (gpuName.includes("4060") || gpuName.includes("7600")) gpuWatts = 160;
  }

  const systemBase = 120;
  const totalDraw = cpuWatts + gpuWatts + systemBase;
  const formulaPsu = Math.ceil((totalDraw * 1.4) / 50) * 50;
  const recommendedPsu = Math.max(formulaPsu, gpuPart?.minRecommendedPsu ?? 0);

  return {
    cpuWatts,
    gpuWatts,
    systemBase,
    totalDraw,
    recommendedPsu,
    gpuFloor: gpuPart?.minRecommendedPsu,
  };
}

export function checkBuildCompatibility(build: FullBuildSelection): CompatibilityNotice[] {
  const notices: CompatibilityNotice[] = [];
  const cpu = findCpuPart(build.cpu);
  const gpu = findGpuPart(build.gpu);
  const ram = findRamPart(build.ram);
  const mobo = findMotherboardPart(build.motherboard);
  const cooler = findCoolerPart(build.cooler);
  const psu = findPsuPart(build.psu);
  const pcCase = findCasePart(build.pcCase);

  const power = calculatePsuEstimate(build.cpu, build.gpu);

  if (cpu && mobo && cpu.socket !== mobo.socket) {
    notices.push({
      id: "socket-mismatch",
      severity: "error",
      title: "CPU & Motherboard Socket Mismatch",
      detail: `${cpu.name} uses ${cpu.socket}, but ${mobo.name} uses ${mobo.socket}.`,
    });
  }

  if (ram && mobo && ram.memoryType !== mobo.memoryType) {
    notices.push({
      id: "ram-mismatch",
      severity: "error",
      title: "RAM Type Incompatible",
      detail: `${ram.name} is ${ram.memoryType}, but ${mobo.name} requires ${mobo.memoryType}.`,
    });
  } else if (cpu && ram && !cpu.memorySupport.includes(ram.memoryType)) {
    notices.push({
      id: "cpu-ram-mismatch",
      severity: "error",
      title: "CPU Does Not Support Selected RAM",
      detail: `${cpu.name} supports ${cpu.memorySupport.join("/")}, not ${ram.memoryType}.`,
    });
  }

  if (mobo && pcCase && !pcCase.supportedFormFactors.includes(mobo.formFactor)) {
    notices.push({
      id: "case-fit",
      severity: "error",
      title: "Motherboard Will Not Fit Case",
      detail: `${pcCase.name} only supports ${pcCase.supportedFormFactors.join(", ")}, not ${mobo.formFactor}.`,
    });
  }

  if (psu) {
    const hardMinimum = Math.max(
      Math.ceil((power.totalDraw * 1.15) / 50) * 50,
      power.gpuFloor ?? 0
    );
    if (psu.watts < hardMinimum) {
      notices.push({
        id: "psu-low",
        severity: "error",
        title: "Power Supply Too Low",
        detail: `${psu.watts}W is below the safe minimum (${power.recommendedPsu}W recommended for ~${power.totalDraw}W estimated draw).`,
      });
    } else if (psu.watts < power.recommendedPsu) {
      notices.push({
        id: "psu-tight",
        severity: "warning",
        title: "Tight PSU Headroom",
        detail: `${psu.watts}W works close to the limit; ${power.recommendedPsu}W gives better transient headroom.`,
      });
    }

    if (gpu && (gpu.atx3Recommended || gpu.uses12vConnector) && !psu.atx31) {
      notices.push({
        id: "atx3-tip",
        severity: "warning",
        title: "ATX 3.1 PSU Recommended",
        detail: `${gpu.name} pairs best with an ATX 3.0/3.1 power supply for transient stability and cleaner power cabling.`,
      });
    }
  }

  if (cpu?.highHeat && cooler?.rating === "basic") {
    notices.push({
      id: "cooler-weak",
      severity: "warning",
      title: "Consider a Stronger CPU Cooler",
      detail: `${cpu.name} can draw up to ${cpu.powerWatts}W under heavy load. A dual-tower air cooler or 280mm/360mm AIO is recommended.`,
    });
  }

  if (
    cpu &&
    gpu &&
    cpu.socket === "AM4" &&
    cpu.name.includes("5600") &&
    gpu.raster1440 >= 115
  ) {
    notices.push({
      id: "cpu-pairing",
      severity: "warning",
      title: "Possible 1080p CPU Bottleneck",
      detail: `${gpu.name} is much faster than ${cpu.name}; consider 1440p/4K or stepping up to an X3D / newer AM5 CPU.`,
    });
  }

  if (notices.length === 0) {
    notices.push({
      id: "all-clear",
      severity: "ok",
      title: "All Core Checks Passed",
      detail: "Socket, RAM type, case size, cooling tier, and PSU wattage look compatible.",
    });
  }

  return notices;
}