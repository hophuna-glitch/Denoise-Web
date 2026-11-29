import type { Tone } from "@/content/site";

// Placeholder thay cho ảnh/video thật: trường màu mờ + grain, gợi cảm giác motion blur.
const tones: Record<Tone, string> = {
  ember:
    "radial-gradient(60% 80% at 30% 40%, #ff6a2b 0%, transparent 60%), radial-gradient(50% 70% at 75% 65%, #7a2a10 0%, transparent 70%), linear-gradient(120deg, #2a160c, #120a06)",
  teal:
    "radial-gradient(60% 70% at 65% 35%, #2f8a9a 0%, transparent 60%), radial-gradient(50% 60% at 25% 75%, #0f3a44 0%, transparent 70%), linear-gradient(160deg, #0b1d22, #05090b)",
  olive:
    "radial-gradient(55% 75% at 40% 45%, #8a8f3a 0%, transparent 60%), radial-gradient(45% 60% at 80% 70%, #3e4a1c 0%, transparent 70%), linear-gradient(140deg, #1c1f0d, #0a0b05)",
  dusk:
    "radial-gradient(60% 70% at 50% 30%, #6b4bd6 0%, transparent 60%), radial-gradient(50% 60% at 20% 80%, #d0583a 0%, transparent 65%), linear-gradient(160deg, #1a1030, #07050d)",
  cream:
    "radial-gradient(60% 70% at 40% 40%, #f1dcb8 0%, transparent 60%), radial-gradient(50% 60% at 80% 75%, #b98a52 0%, transparent 70%), linear-gradient(140deg, #3a2a18, #17110a)",
  ink:
    "radial-gradient(55% 70% at 60% 40%, #3b4a5e 0%, transparent 60%), radial-gradient(40% 50% at 25% 70%, #1f2733 0%, transparent 70%), linear-gradient(160deg, #0e1218, #050608)",
};

export function Shot({
  tone,
  label,
  className = "",
  children,
}: {
  tone: Tone;
  label?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`shot overflow-hidden ${/\babsolute\b/.test(className) ? "" : "relative"} ${className}`} style={{ background: tones[tone] }}>
      <div className="grain" aria-hidden />
      {label && (
        <span className="absolute bottom-3 right-3 z-10 rounded-full border border-white/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/50">
          {label}
        </span>
      )}
      {children}
    </div>
  );
}
