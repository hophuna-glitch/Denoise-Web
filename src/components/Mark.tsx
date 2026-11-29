export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Wordmark tạm dựng bằng chữ, mô phỏng logo "Denoise PRODUCTION". Thay bằng file logo thật của studio.
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label="DeNoise Production">
      <span className="text-[20px] font-bold normal-case tracking-[-0.02em]" style={{ fontStretch: "125%" }}>
        Denoise
      </span>
      <span className="mt-[3px] text-[7px] font-semibold tracking-[0.32em]">PRODUCTION</span>
    </span>
  );
}
