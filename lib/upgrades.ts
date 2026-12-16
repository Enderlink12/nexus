import { BenchmarkCpu, BenchmarkDataset, BenchmarkGpu, CompatibilityReport, GameSpec } from "./compatibility";

// Replace with your Amazon Associates tracking ID once approved
export const AMAZON_AFFILIATE_TAG = "nexusgaming-20";

export function buildAmazonSearchUrl(productName: string): string {
  const query = encodeURIComponent(productName);
  return `https://www.amazon.com/s?k=${query}&tag=${AMAZON_AFFILIATE_TAG}`;
}

export interface UpgradeSuggestion {
  component: "CPU" | "GPU";
  name: string;
  brand: string;
  score: number;
  detail: string;
  reason: string;
  amazonUrl: string;
}

export function getSmartUpgrades(
  report: CompatibilityReport,
  game: GameSpec,
  benchmarks: BenchmarkDataset | null
): { headline: string; suggestions: UpgradeSuggestion[] } {
  if (!benchmarks) {
    return { headline: "", suggestions: [] };
  }

  const cpuScore = report.cpu.benchmarkScore;
  const gpuScore = report.gpu.benchmarkScore;

  const needsGpuUpgrade =
    report.gpu.rating === "Below Minimum" ||
    report.gpu.rating === "Needs Improvement" ||
    report.bottleneck.status === "Potential GPU bottleneck";

  const needsCpuUpgrade =
    report.cpu.rating === "Below Minimum" ||
    report.cpu.rating === "Needs Improvement" ||
    report.bottleneck.status === "Potential CPU bottleneck";

  const suggestions: UpgradeSuggestion[] = [];
  let headline = "";

  // Prioritize whichever part is weaker or bottlenecking the system
  const prioritizeCpu =
    needsCpuUpgrade &&
    (!needsGpuUpgrade ||
      report.bottleneck.status === "Potential CPU bottleneck" ||
      (cpuScore !== null && gpuScore !== null && cpuScore < gpuScore - 10));

  if (prioritizeCpu) {
    const baseline = Math.max(cpuScore ?? 0, game.recommendedCpuScore);
    const targetMin = Math.min(95, baseline + 8);
    const targetMax = Math.min(100, baseline + 28);
    headline =
      report.bottleneck.status === "Potential CPU bottleneck"
        ? "Your CPU is holding back your graphics card. Upgrading to one of these processors will balance your rig:"
        : `Upgrade your processor to comfortably clear ${game.name}'s recommended target:`;

    const candidates = benchmarks.data.cpus
      .filter(
        (c: BenchmarkCpu) =>
          c.device_class === "desktop" &&
          c.release_year >= 2021 &&
          c.performance_index >= targetMin &&
          c.performance_index <= targetMax &&
          c.name !== report.cpu.matchedModel
      )
      .sort((a, b) => a.performance_index - b.performance_index);

    const picked: BenchmarkCpu[] = [];
    for (const c of candidates) {
      if (picked.length >= 3) break;
      if (!picked.some((p) => Math.abs(p.performance_index - c.performance_index) < 3)) {
        picked.push(c);
      }
    }

    for (const cpu of picked) {
      suggestions.push({
        component: "CPU",
        name: cpu.name,
        brand: cpu.brand,
        score: cpu.performance_index,
        detail: `${cpu.cores}C / ${cpu.threads}T · Score ${cpu.performance_index}/100`,
        reason: cpuScore
          ? `+${cpu.performance_index - cpuScore} pts faster than your current CPU`
          : `Exceeds ${game.name} recommended CPU score (${game.recommendedCpuScore})`,
        amazonUrl: buildAmazonSearchUrl(cpu.name),
      });
    }
  } else if (needsGpuUpgrade) {
    const baseline = Math.max(gpuScore ?? 0, game.recommendedGpuScore);
    const targetMin = Math.min(94, baseline + 8);
    const targetMax = Math.min(100, baseline + 30);
    headline =
      report.bottleneck.status === "Potential GPU bottleneck"
        ? "Your GPU is the primary limiter in your build. These graphics cards match your CPU headroom:"
        : `Upgrade your graphics card to hit smoother frame rates in ${game.name}:`;

    const candidates = benchmarks.data.gpus
      .filter(
        (g: BenchmarkGpu) =>
          g.device_class === "desktop" &&
          g.release_year >= 2021 &&
          g.memory_size_gb >= 8 &&
          g.performance_index >= targetMin &&
          g.performance_index <= targetMax &&
          g.name !== report.gpu.matchedModel
      )
      .sort((a, b) => a.performance_index - b.performance_index);

    const picked: BenchmarkGpu[] = [];
    for (const g of candidates) {
      if (picked.length >= 3) break;
      if (!picked.some((p) => Math.abs(p.performance_index - g.performance_index) < 4)) {
        picked.push(g);
      }
    }

    for (const gpu of picked) {
      suggestions.push({
        component: "GPU",
        name: gpu.name,
        brand: gpu.brand,
        score: gpu.performance_index,
        detail: `${gpu.memory_size_gb} GB ${gpu.memory_type} · Score ${gpu.performance_index}/100`,
        reason: gpuScore
          ? `+${gpu.performance_index - gpuScore} pts faster than your current GPU`
          : `Exceeds ${game.name} recommended GPU score (${game.recommendedGpuScore})`,
        amazonUrl: buildAmazonSearchUrl(gpu.name),
      });
    }
  }

  return { headline, suggestions };
}
