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

// Dấu chấm chuyển cỡ (nhiễu → tín hiệu), đặt giữa dòng tiêu đề hero. Thay bằng mark thật của studio nếu có.
export function DotMark({ className = "" }: { className?: string }) {
  const dots = [];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) dots.push(<circle key={`${x}-${y}`} cx={6 + x * 12} cy={6 + y * 12} r={1.6 + x} />); // 1.6→4.6: tròn, không dính nhau, không tràn khung 48
  return (
    <svg viewBox="0 0 48 48" className={className} fill="currentColor" aria-hidden>
      {dots}
    </svg>
  );
}
