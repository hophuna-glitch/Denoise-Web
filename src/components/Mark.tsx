// Logo mark tạm: lưới điểm "nhiễu" tan dần thành tín hiệu sạch. Thay bằng logo thật của DeNoise.
export function Mark({ className = "" }: { className?: string }) {
  const dots = [];
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const r = 2 + x * 1.6;
      dots.push(<circle key={`${x}-${y}`} cx={6 + x * 12} cy={6 + y * 12} r={r} />);
    }
  }
  return (
    <svg viewBox="0 0 48 48" className={className} fill="currentColor" aria-hidden>
      {dots}
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
