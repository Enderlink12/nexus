export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="flex min-h-[calc(100vh-94px)] flex-col items-center justify-center bg-[#0b0c0b] px-6 text-[#f5f5ed]"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-white/15 border-t-[#d9ff70]" />
        <div className="flex h-10 w-10 items-center justify-center bg-[#d9ff70] text-xl font-black text-[#0b0c0b]">
          N
        </div>
      </div>

      <p className="mt-6 animate-pulse font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#d9ff70]">
        Loading Nexus...
      </p>
      <span className="sr-only">Loading content, please wait.</span>
    </div>
  );
}