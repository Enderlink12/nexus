import Link from "next/link";

const QUICK_LINKS = [
  { href: "/games", label: "Benchmarks & Games", detail: "Browse games & PC specs" },
  { href: "/builder", label: "PC Builder", detail: "Plan your next rig" },
  { href: "/compatibility", label: "PC Checker", detail: "Test bottlenecks & specs" },
  { href: "/guides", label: "Guides", detail: "Tips & hardware reads" },
];

export default function NotFound() {
  return (
    <main className="relative flex min-h-[calc(100vh-94px)] items-center justify-center overflow-hidden bg-[#0b0c0b] px-6 py-20 text-[#f5f5ed]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#d9ff70]/[0.08] blur-3xl"
      />

      <div className="relative z-10 w-full max-w-2xl border border-white/15 bg-[#111310]/95 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-12">
        <div className="mb-6 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#d9ff70]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9ff70] shadow-[0_0_12px_rgba(217,255,112,0.75)]" />
          <span>Error 404 · Route Not Found</span>
        </div>

        <h1 className="text-6xl font-black leading-none tracking-[-0.06em] text-white sm:text-8xl">
          404<span className="text-[#d9ff70]">.</span>
        </h1>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#c5cab9] sm:text-lg">
          This page isn&apos;t in the Nexus database—it may have been moved,
          renamed, or mistyped.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 border border-[#d9ff70] bg-[#d9ff70] px-5 py-3 text-xs font-black uppercase tracking-[0.14em] transition hover:bg-transparent"
          >
            <span className="text-[#0b0c0b] transition group-hover:text-[#d9ff70]">
              Back to Home
            </span>
            <span
              aria-hidden="true"
              className="text-[#0b0c0b] transition group-hover:text-[#d9ff70]"
            >
              ↗
            </span>
          </Link>

          <Link
            href="/community"
            className="group inline-flex items-center gap-2.5 border border-white/25 bg-white/[0.04] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] transition hover:border-[#d9ff70]"
          >
            <span className="text-white transition group-hover:text-[#d9ff70]">
              Rig Gallery
            </span>
            <span
              aria-hidden="true"
              className="text-white transition group-hover:text-[#d9ff70]"
            >
              ↗
            </span>
          </Link>
        </div>

        <div className="mt-10 border-t border-white/15 pt-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#d9ff70]">
              Jump Instead
            </span>
            <span className="font-mono text-[11px] text-[#a5aa9a]">
              Or press{" "}
              <kbd className="border border-white/25 bg-white/[0.06] px-1.5 py-0.5 text-white">
                Ctrl K
              </kbd>{" "}
              to search
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-3 border border-white/15 bg-[#0b0c0b] px-4 py-3.5 transition hover:border-[#d9ff70] hover:bg-[#d9ff70]/[0.06]"
              >
                <div>
                  <p className="text-sm font-bold text-white transition group-hover:text-[#d9ff70]">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#a5aa9a]">{item.detail}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-lg text-[#d9ff70] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}