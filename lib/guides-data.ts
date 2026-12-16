export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image?: string;
  content: string;
}

export const ALL_GUIDES: Guide[] = [
  {
    slug: "cyberpunk-2077-best-settings",
    title: "Best Graphics Settings for Cyberpunk 2077 to Boost FPS",
    excerpt: "Maximize your frame rate in Night City without sacrificing visual fidelity. Here are the optimal settings for mid-range and high-end GPUs.",
    date: "2026-12-16",
    author: "Nexus Team",
    image: "/images/games/cyberpunk-cover.png",
    content: `
## The Balance of Beauty and Performance
Cyberpunk 2077 is one of the most demanding games on the market. To hit that sweet 60+ FPS mark, you need to be smart about your settings.

### Key Settings to Change
- **Volumetric Fog Resolution:** Turn this to Low or Medium. It has a massive performance cost and the visual difference is minimal.
- **Screen Space Reflections Quality:** Set to Low. High and Psycho will drain your GPU resources.
- **Color Precision:** Set to Medium.
- **DLSS / FSR:** If you have an RTX card, set DLSS to Auto or Balanced. For AMD, use FSR 2.1 on Quality.

### Ray Tracing: Is it worth it?
Unless you are rocking an RTX 4070 or higher, we recommend keeping Ray Tracing OFF for smooth combat. If you must have it, enable Ray-Traced Reflections only.
    `
  },
  {
    slug: "how-to-fix-cpu-bottleneck",
    title: "How to Identify and Fix a CPU Bottleneck",
    excerpt: "Is your graphics card being held back? Learn how to spot a CPU bottleneck and what you can do to fix it.",
    date: "2026-12-10",
    author: "Nexus Team",
    image: "/images/games/cpu-cover.png",
    content: `
## What is a Bottleneck?
A bottleneck occurs when one component in your PC limits the performance of another. If you have an RTX 4080 paired with a Ryzen 5 3600, your GPU is spending a lot of time waiting for your CPU to send it instructions.

### How to Check
- Use the Nexus PC Build Planner to calculate your system balance.
- Check GPU utilization in-game. If your GPU is running at 60-70% usage while your CPU is pegged at 100%, you have a CPU bottleneck.

### How to Fix It
1. **Increase Game Resolution:** Moving from 1080p to 1440p puts more load on the GPU, balancing the system.
2. **Close Background Apps:** Discord, Chrome, and OBS eat CPU cycles. 
3. **Upgrade Your CPU:** Sometimes, the only real fix is moving to a newer platform.
    `
  }
];

export function getGuideBySlug(slug: string) {
  return ALL_GUIDES.find(g => g.slug === slug);
}