export type RatingLabel =
  | "Excellent"
  | "Good"
  | "Needs Improvement"
  | "Below Minimum"
  | "Insufficient information";

export type BottleneckLabel =
  | "Balanced system"
  | "Potential CPU bottleneck"
  | "Potential GPU bottleneck"
  | "Insufficient information";

export type CpuCatalogueRow = [
  string,
  string,
  string,
  number | null,
  number | null,
  number | null,
  number | string | null
];

export type GpuCatalogueRow = [
  string,
  string,
  string,
  number | null,
  number | null
];

export interface BenchmarkCpu {
  name: string;
  brand: string;
  platform: string;
  device_class: string;
  cores: number;
  threads: number;
  base_clock_mhz: number;
  boost_clock_mhz: number;
  release_year: number;
  single_core_index: number;
  performance_index: number;
}

export interface BenchmarkGpu {
  name: string;
  brand: string;
  platform: string;
  device_class: string;
  memory_size_gb: number;
  memory_type: string;
  bus_width_bits: number | null;
  release_year: number;
  raster_index: number;
  performance_index: number;
}

export interface BenchmarkDataset {
  metadata: {
    title: string;
    version: string;
    release_date: string;
    license: string;
    citation: string;
    homepage: string;
    total_cpus: number;
    total_gpus: number;
  };
  data: {
    cpus: BenchmarkCpu[];
    gpus: BenchmarkGpu[];
  };
}

export interface GameSpec {
  name: string;
  minimumRamGb: number;
  recommendedRamGb: number | null;
  minimumStorageGb: number;
  ssdRecommended: boolean;
  minimumOS: string;
  minimumCPU: string;
  recommendedCPU: string;
  minimumCpuScore: number;
  recommendedCpuScore: number;
  minimumCpuYear: number;
  minimumGpuScore: number;
  recommendedGpuScore: number;
  minimumGpuVramGb: number;
  minimumGpuYear: number;
  minimumGPU: string;
  recommendedGPU: string;
  note: string;
  sourceUrl: string;
  sourceLabel: string;
}

export const GAMES: Record<string, GameSpec> = {
  valorant: {
    name: "VALORANT",
    minimumRamGb: 4,
    recommendedRamGb: 4,
    minimumStorageGb: 45,
    ssdRecommended: false,
    minimumOS: "Windows 10 64-bit (Build 19041+) or Windows 11",
    minimumCPU: "Intel i3-540 or AMD Athlon 200GE",
    recommendedCPU: "Intel i3-4150 or AMD Ryzen 3 1200",
    minimumCpuScore: 30,
    recommendedCpuScore: 44,
    minimumCpuYear: 2010,
    minimumGPU: "Intel HD 4000 or AMD Radeon R5 220",
    recommendedGPU: "NVIDIA GeForce GT 730 or AMD Radeon R7 240",
    minimumGpuScore: 22,
    recommendedGpuScore: 31,
    minimumGpuVramGb: 1,
    minimumGpuYear: 2012,
    note: "Requires DirectX 11 and SSE 4.2 or AVX support. Windows 11 also requires TPM 2.0 and Secure Boot.",
    sourceUrl: "https://playvalorant.com/en-us/specs/",
    sourceLabel: "VALORANT"
  },
  cs2: {
    name: "COUNTER-STRIKE 2",
    minimumRamGb: 8,
    recommendedRamGb: 16,
    minimumStorageGb: 85,
    ssdRecommended: true,
    minimumOS: "Windows 10",
    minimumCPU: "Intel Core i5-750 or equivalent (4 hardware threads)",
    recommendedCPU: "Intel Core i5-7500 / Ryzen 5 1600+ (community target; Steam lists minimum only)",
    minimumCpuScore: 35,
    recommendedCpuScore: 48,
    minimumCpuYear: 2009,
    minimumGPU: "1 GB+ VRAM, DirectX 11 compatible, Shader Model 5.0",
    recommendedGPU: "NVIDIA GTX 1060 / AMD RX 580+ (community target; Steam lists minimum only)",
    minimumGpuScore: 28,
    recommendedGpuScore: 50,
    minimumGpuVramGb: 1,
    minimumGpuYear: 2012,
    note: "Requires DirectX 11 and 85 GB available storage. Valve only publishes minimum specs on Steam; recommended tier reflects competitive 1080p play.",
    sourceUrl: "https://store.steampowered.com/app/730/Counter_Strike_2/",
    sourceLabel: "Counter-Strike 2"
  },
  fortnite: {
    name: "FORTNITE",
    minimumRamGb: 8,
    recommendedRamGb: 16,
    minimumStorageGb: 90,
    ssdRecommended: true,
    minimumOS: "Windows 10 64-bit (version 22H2) or newer",
    minimumCPU: "Intel Core i3-3225 3.3 GHz",
    recommendedCPU: "Intel Core i5-7300U or AMD Ryzen 3 3300U",
    minimumCpuScore: 33,
    recommendedCpuScore: 46,
    minimumCpuYear: 2012,
    minimumGPU: "Intel HD 4000 or AMD Radeon Vega 8",
    recommendedGPU: "NVIDIA GTX 960 or AMD R9 280",
    minimumGpuScore: 26,
    recommendedGpuScore: 43,
    minimumGpuVramGb: 2,
    minimumGpuYear: 2012,
    note: "Epic Quality and Nanite/Lumen settings require considerably stronger hardware than the standard recommended tier.",
    sourceUrl: "https://www.epicgames.com/help/en-US/c-Category_Fortnite/c-Fortnite_TechnicalSupport/what-are-the-system-requirements-for-fortnite-on-pc-a000084912",
    sourceLabel: "Fortnite"
  },
  minecraft: {
    name: "MINECRAFT JAVA EDITION",
    minimumRamGb: 8,
    recommendedRamGb: 16,
    minimumStorageGb: 4,
    ssdRecommended: false,
    minimumOS: "Windows 10 64-bit or newer",
    minimumCPU: "Modern 4-core processor",
    recommendedCPU: "Intel Core i5-12400 or AMD Ryzen 5 5600",
    minimumCpuScore: 44,
    recommendedCpuScore: 72,
    minimumCpuYear: 2015,
    minimumGPU: "Vulkan 1.3-capable GPU with 2 GB VRAM",
    recommendedGPU: "NVIDIA RTX 2060, AMD RX 5600 XT or Intel Arc A580",
    minimumGpuScore: 35,
    recommendedGpuScore: 63,
    minimumGpuVramGb: 2,
    minimumGpuYear: 2015,
    note: "For integrated graphics, Mojang lists a 12 GB minimum RAM target. Heavy modpacks or shaders need a stronger GPU.",
    sourceUrl: "https://www.minecraft.net/en-us/article/minecraft-java-edition-system-requirements",
    sourceLabel: "Minecraft Java"
  }
};

export type GameKey = keyof typeof GAMES;

function normalizeHardwareName(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\b(nvidia|amd|intel|ati|radeon|geforce|core|ryzen|processor|graphics|with|series)\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function compactKey(raw: string): string {
  return normalizeHardwareName(raw).replace(/\s+/g, "");
}

export function findBenchmarkCpu(
  cpuName: string,
  cpus: BenchmarkCpu[]
): BenchmarkCpu | null {
  if (!cpuName.trim() || !cpus.length) return null;
  const exactLower = cpuName.trim().toLowerCase();
  const exact = cpus.find((c) => c.name.toLowerCase() === exactLower);
  if (exact) return exact;

  const targetCompact = compactKey(cpuName);
  if (!targetCompact) return null;

  const normExact = cpus.find((c) => compactKey(c.name) === targetCompact);
  if (normExact) return normExact;

  const tokens = normalizeHardwareName(cpuName).split(" ").filter(Boolean);
  let best: BenchmarkCpu | null = null;
  let bestScore = 0;

  for (const item of cpus) {
    const itemTokens = normalizeHardwareName(item.name).split(" ").filter(Boolean);
    const matched = tokens.filter((t) => itemTokens.includes(t)).length;
    if (matched === tokens.length && tokens.length >= 2) {
      const penalty = Math.abs(itemTokens.length - tokens.length);
      const score = 100 - penalty;
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
  }

  return best;
}

export function findBenchmarkGpu(
  gpuName: string,
  gpus: BenchmarkGpu[]
): BenchmarkGpu | null {
  if (!gpuName.trim() || !gpus.length) return null;
  const exactLower = gpuName.trim().toLowerCase();
  const exact = gpus.find((g) => g.name.toLowerCase() === exactLower);
  if (exact) return exact;

  const targetCompact = compactKey(gpuName);
  if (!targetCompact) return null;

  const normExact = gpus.find((g) => compactKey(g.name) === targetCompact);
  if (normExact) return normExact;

  const tokens = normalizeHardwareName(gpuName).split(" ").filter(Boolean);
  let best: BenchmarkGpu | null = null;
  let bestScore = 0;

  for (const item of gpus) {
    const itemTokens = normalizeHardwareName(item.name).split(" ").filter(Boolean);
    const matched = tokens.filter((t) => itemTokens.includes(t)).length;
    if (matched === tokens.length && tokens.length >= 2) {
      const penalty = Math.abs(itemTokens.length - tokens.length);
      const score = 100 - penalty;
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
  }

  return best;
}

function scoreToRating(score: number, minScore: number, recScore: number): RatingLabel {
  if (score < minScore) return "Below Minimum";
  if (score < recScore) return "Needs Improvement";
  if (score >= recScore + 15) return "Excellent";
  return "Good";
}

export interface ComponentEvaluation {
  rating: RatingLabel;
  summary: string;
  benchmarkScore: number | null;
  matchedModel: string | null;
}

export interface CompatibilityReport {
  overall: RatingLabel;
  cpu: ComponentEvaluation;
  gpu: ComponentEvaluation;
  ram: ComponentEvaluation;
  storage: ComponentEvaluation;
  os: ComponentEvaluation;
  bottleneck: {
    status: BottleneckLabel;
    detail: string;
  };
}

export function evaluateCompatibility(
  hardware: {
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
    operating_system: string;
  },
  game: GameSpec,
  benchmarks: BenchmarkDataset | null,
  cpuCatalogue: CpuCatalogueRow[],
  gpuCatalogue: GpuCatalogueRow[]
): CompatibilityReport {
  let cpuEval: ComponentEvaluation = {
    rating: "Insufficient information",
    summary: "Enter your processor in Hardware Setup to benchmark it.",
    benchmarkScore: null,
    matchedModel: null
  };

  if (hardware.cpu.trim()) {
    const benchCpu = benchmarks ? findBenchmarkCpu(hardware.cpu, benchmarks.data.cpus) : null;
    if (benchCpu) {
      const rating = scoreToRating(
        benchCpu.performance_index,
        game.minimumCpuScore,
        game.recommendedCpuScore
      );
      cpuEval = {
        rating,
        benchmarkScore: benchCpu.performance_index,
        matchedModel: benchCpu.name,
        summary: `Benchmark score: ${benchCpu.performance_index}/100 (Single-core: ${benchCpu.single_core_index}/100 · ${benchCpu.cores}C/${benchCpu.threads}T). Target: ${game.minimumCpuScore} min / ${game.recommendedCpuScore} rec.`
      };
    } else {
      const catCpu = cpuCatalogue.find(
        (c) => c[1].toLowerCase() === hardware.cpu.trim().toLowerCase()
      );
      if (catCpu && catCpu[3] && catCpu[4]) {
        const year = catCpu[3];
        const cores = catCpu[4];
        const rating: RatingLabel =
          year < game.minimumCpuYear || cores < 2
            ? "Below Minimum"
            : year >= game.minimumCpuYear + 4 && cores >= 4
              ? "Good"
              : "Needs Improvement";
        cpuEval = {
          rating,
          benchmarkScore: null,
          matchedModel: catCpu[1],
          summary: `Catalogue match (${year}, ${cores} cores). Estimated from release year and core count (not in 2014–2026 benchmark table).`
        };
      } else {
        cpuEval = {
          rating: "Insufficient information",
          benchmarkScore: null,
          matchedModel: null,
          summary: "CPU model not matched in benchmark dataset. Select an exact model in Hardware Setup."
        };
      }
    }
  }

  let gpuEval: ComponentEvaluation = {
    rating: "Insufficient information",
    summary: "Enter your graphics card in Hardware Setup to benchmark it.",
    benchmarkScore: null,
    matchedModel: null
  };

  if (hardware.gpu.trim()) {
    const benchGpu = benchmarks ? findBenchmarkGpu(hardware.gpu, benchmarks.data.gpus) : null;
    if (benchGpu) {
      let rating = scoreToRating(
        benchGpu.performance_index,
        game.minimumGpuScore,
        game.recommendedGpuScore
      );
      if (
        benchGpu.device_class !== "integrated" &&
        benchGpu.memory_size_gb > 0 &&
        benchGpu.memory_size_gb < game.minimumGpuVramGb &&
        rating !== "Below Minimum"
      ) {
        rating = "Needs Improvement";
      }
      gpuEval = {
        rating,
        benchmarkScore: benchGpu.performance_index,
        matchedModel: benchGpu.name,
        summary: `Benchmark score: ${benchGpu.performance_index}/100 (${benchGpu.memory_size_gb > 0 ? `${benchGpu.memory_size_gb} GB ${benchGpu.memory_type}` : "Shared VRAM"}). Target: ${game.minimumGpuScore} min / ${game.recommendedGpuScore} rec.`
      };
    } else {
      const catGpu = gpuCatalogue.find(
        (g) => g[1].toLowerCase() === hardware.gpu.trim().toLowerCase()
      );
      if (catGpu && catGpu[3] !== null) {
        const year = catGpu[3];
        const vram = catGpu[4] ?? 0;
        const rating: RatingLabel =
          year < game.minimumGpuYear || vram < game.minimumGpuVramGb
            ? "Below Minimum"
            : "Needs Improvement";
        gpuEval = {
          rating,
          benchmarkScore: null,
          matchedModel: catGpu[1],
          summary: `Catalogue match (${year}, ${vram} GB VRAM). Estimated from release year and VRAM (not in 2014–2026 benchmark table).`
        };
      } else {
        gpuEval = {
          rating: "Insufficient information",
          benchmarkScore: null,
          matchedModel: null,
          summary: "GPU model not matched in benchmark dataset. Select an exact model in Hardware Setup."
        };
      }
    }
  }

  let ramEval: ComponentEvaluation = {
    rating: "Insufficient information",
    summary: "Select your RAM capacity in Hardware Setup.",
    benchmarkScore: null,
    matchedModel: null
  };

  const ramMatch = hardware.ram.match(/\d+(?:\.\d+)?/);
  if (ramMatch && hardware.ram !== "Other / Not sure") {
    const gb = Number(ramMatch[0]);
    const rec = game.recommendedRamGb ?? game.minimumRamGb;
    let rating: RatingLabel;
    if (gb < game.minimumRamGb) {
      rating = "Below Minimum";
    } else if (gb < rec) {
      rating = "Needs Improvement";
    } else if (gb >= rec * 2 && gb >= 16) {
      rating = "Excellent";
    } else {
      rating = "Good";
    }
    ramEval = {
      rating,
      benchmarkScore: null,
      matchedModel: hardware.ram,
      summary: `${gb} GB installed vs ${game.minimumRamGb} GB minimum / ${rec} GB recommended.`
    };
  }

  let storageEval: ComponentEvaluation = {
    rating: "Insufficient information",
    summary: "Select your storage drive in Hardware Setup.",
    benchmarkScore: null,
    matchedModel: null
  };

  if (hardware.storage && hardware.storage !== "Other / Not sure") {
    const sizeMatch = hardware.storage.match(/([\d.]+)\s*(GB|TB)/i);
    const totalGb = sizeMatch
      ? Number(sizeMatch[1]) * (sizeMatch[2].toUpperCase() === "TB" ? 1000 : 1)
      : null;
    const isSsd = /ssd|nvme/i.test(hardware.storage);
    const isNvme = /nvme/i.test(hardware.storage);

    if (totalGb !== null && totalGb < game.minimumStorageGb) {
      storageEval = {
        rating: "Below Minimum",
        benchmarkScore: null,
        matchedModel: hardware.storage,
        summary: `Total drive size (${totalGb} GB) is smaller than the ${game.minimumStorageGb} GB game requirement.`
      };
    } else if (game.ssdRecommended && !isSsd) {
      storageEval = {
        rating: "Needs Improvement",
        benchmarkScore: null,
        matchedModel: hardware.storage,
        summary: `Enough total capacity (${game.minimumStorageGb} GB needed), but an SSD is recommended over an HDD for smooth loading.`
      };
    } else {
      storageEval = {
        rating: isNvme ? "Excellent" : "Good",
        benchmarkScore: null,
        matchedModel: hardware.storage,
        summary: `${hardware.storage} meets the ${game.minimumStorageGb} GB requirement${isSsd ? " with fast SSD speeds" : ""}. Ensure at least ${game.minimumStorageGb} GB is free.`
      };
    }
  }

  let osEval: ComponentEvaluation = {
    rating: "Insufficient information",
    summary: "Select your operating system in Hardware Setup.",
    benchmarkScore: null,
    matchedModel: null
  };

  const osLower = hardware.operating_system.toLowerCase();
  if (osLower) {
    if (osLower.includes("windows 11")) {
      osEval = {
        rating: "Excellent",
        benchmarkScore: null,
        matchedModel: hardware.operating_system,
        summary: "Windows 11 meets modern 64-bit OS requirements."
      };
    } else if (osLower.includes("windows 10")) {
      osEval = {
        rating: "Good",
        benchmarkScore: null,
        matchedModel: hardware.operating_system,
        summary: `Compatible with ${game.minimumOS}.`
      };
    } else if (osLower.includes("linux") || osLower.includes("macos")) {
      const supported = game.name.includes("MINECRAFT") || game.name.includes("COUNTER-STRIKE");
      osEval = {
        rating: supported ? "Good" : "Below Minimum",
        benchmarkScore: null,
        matchedModel: hardware.operating_system,
        summary: supported
          ? `${hardware.operating_system} has native support, though official specs target Windows.`
          : `${game.name} requires ${game.minimumOS} and does not officially support ${hardware.operating_system}.`
      };
    } else {
      osEval = {
        rating: "Insufficient information",
        benchmarkScore: null,
        matchedModel: hardware.operating_system,
        summary: `Verify that your OS meets ${game.minimumOS}.`
      };
    }
  }

  let bottleneck: { status: BottleneckLabel; detail: string } = {
    status: "Insufficient information",
    detail: "Select both a catalogued CPU and GPU to analyze system balance and bottlenecks."
  };

  if (cpuEval.benchmarkScore !== null && gpuEval.benchmarkScore !== null) {
    const diff = cpuEval.benchmarkScore - gpuEval.benchmarkScore;
    if (diff <= -18) {
      bottleneck = {
        status: "Potential CPU bottleneck",
        detail: `Your GPU (${gpuEval.benchmarkScore}/100) is significantly faster than your CPU (${cpuEval.benchmarkScore}/100), which can limit frame rates in CPU-heavy esports titles.`
      };
    } else if (diff >= 22) {
      bottleneck = {
        status: "Potential GPU bottleneck",
        detail: `Your CPU (${cpuEval.benchmarkScore}/100) has plenty of headroom over your GPU (${gpuEval.benchmarkScore}/100), so graphics settings will be the primary limiter.`
      };
    } else {
      bottleneck = {
        status: "Balanced system",
        detail: `Your CPU (${cpuEval.benchmarkScore}/100) and GPU (${gpuEval.benchmarkScore}/100) are well matched for gaming without severe bottlenecks.`
      };
    }
  }

  const coreRatings = [cpuEval.rating, gpuEval.rating, ramEval.rating, osEval.rating];
  const rank: Record<RatingLabel, number> = {
    "Below Minimum": 1,
    "Insufficient information": 2,
    "Needs Improvement": 3,
    "Good": 4,
    "Excellent": 5
  };

  let overall: RatingLabel = "Excellent";
  if (coreRatings.includes("Below Minimum")) {
    overall = "Below Minimum";
  } else if (coreRatings.includes("Insufficient information")) {
    overall = "Insufficient information";
  } else {
    overall = coreRatings.reduce((min, cur) => (rank[cur] < rank[min] ? cur : min), "Excellent");
  }

  return {
    overall,
    cpu: cpuEval,
    gpu: gpuEval,
    ram: ramEval,
    storage: storageEval,
    os: osEval,
    bottleneck
  };
}
