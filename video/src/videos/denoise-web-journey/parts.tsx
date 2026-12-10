import { loadFont } from "@remotion/fonts";
import { useLayoutEffect, useRef } from "react";
import { Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// Màu và chữ lấy đúng từ web (DESIGN.md + hero của denoiseproduction.vn).
export const C = {
  ink: "#0d141b",
  slate: "#354b60",
  steel: "#7394ac",
  mist: "#b8d0de",
  frost: "#f0f5f7",
  rule: "rgba(184,208,222,0.28)",
};
export const W = 1080;
export const H = 1920;
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);

const VI = "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB";
const EXT = "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0";
const LAT = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2190-2193,U+2212";
const face = (family: string, file: string, range: string, extra: { weight?: string; stretch?: string } = {}) =>
  loadFont({ family, url: staticFile(`fonts/${file}`), unicodeRange: range, ...extra });
face("Archivo", "archivo-vietnamese-wdth-normal.woff2", VI, { weight: "100 900", stretch: "62% 125%" });
face("Archivo", "archivo-latin-ext-wdth-normal.woff2", EXT, { weight: "100 900", stretch: "62% 125%" });
face("Archivo", "archivo-latin-wdth-normal.woff2", LAT, { weight: "100 900", stretch: "62% 125%" });
face("InterT", "inter-tight-vietnamese-wght-normal.woff2", VI, { weight: "100 900" });
face("InterT", "inter-tight-latin-ext-wght-normal.woff2", EXT, { weight: "100 900" });
face("InterT", "inter-tight-latin-wght-normal.woff2", LAT, { weight: "100 900" });
face("Plex", "ibm-plex-mono-vietnamese-400-normal.woff2", VI, { weight: "400" });
face("Plex", "ibm-plex-mono-latin-ext-400-normal.woff2", EXT, { weight: "400" });
face("Plex", "ibm-plex-mono-latin-400-normal.woff2", LAT, { weight: "400" });

export const SANS = "Archivo, sans-serif";
export const MONO = "Plex, monospace";

/** Thời gian của cảnh tính theo khung 30 fps (đơn vị của storyboard). */
export function useT() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (f * 30) / fps;
  /** 0 → 1 giữa hai mốc (khung 30 fps). */
  const k = (a: number, b: number, e = EASE) =>
    interpolate(t, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
  /** Đổi số khung 30 fps sang khung của composition, cho <Sequence>. */
  const F = (n: number) => Math.round((n * fps) / 30);
  return { t, k, F };
}

/** Giấy kẻ ô: lưới nhỏ 54 px, lưới lớn 270 px; `p` cho lưới trải ra từ góc trên trái. */
export function Grid({ p = 1, opacity = 1 }: { p?: number; opacity?: number }) {
  const cut = (1 - p) * 100;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        clipPath: `inset(0 ${cut}% ${cut}% 0)`,
        backgroundImage:
          "linear-gradient(rgba(184,208,222,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(184,208,222,.07) 1px,transparent 1px),linear-gradient(rgba(184,208,222,.15) 1px,transparent 1px),linear-gradient(90deg,rgba(184,208,222,.15) 1px,transparent 1px)",
        backgroundSize: "54px 54px,54px 54px,270px 270px,270px 270px",
      }}
    />
  );
}

export function Label({ children, y = 150, x = 80, opacity = 1, size = 26 }: { children: React.ReactNode; y?: number; x?: number; opacity?: number; size?: number }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, fontFamily: MONO, fontSize: size, color: C.steel, letterSpacing: "0.02em", opacity }}>
      {children}
    </div>
  );
}

function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Hạt trắng như hero của web: vị trí là hàm thuần của thời gian (dòng chảy ngầm xoay lệch khung),
 * nên khung nào render cũng ra đúng một hình.
 */
export function Grain({
  count,
  seed = 1,
  t,
  clip,
  alpha = 1,
  size = 3,
  speed = 1,
}: {
  count: number;
  seed?: number;
  t: number;
  clip?: (ctx: CanvasRenderingContext2D) => void;
  alpha?: number;
  size?: number;
  speed?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (clip) {
      clip(ctx);
      ctx.clip();
    }
    ctx.fillStyle = "#ffffff";
    ctx.globalAlpha = alpha;
    const r = rng(seed);
    const s = (t / 30) * speed;
    const k1 = (2 * Math.PI) / 520, k2 = (2 * Math.PI) / 430, cr = Math.cos(0.45), sr = Math.sin(0.45);
    for (let i = 0; i < count; i++) {
      const bx = r() * W, by = r() * H, ph = r() * 6.28;
      const p = (bx * cr + by * sr) * k1 + s * 0.31, q = (by * cr - bx * sr) * k2 - s * 0.23;
      const x = bx + 26 * Math.sin(q + ph * 0.2) + 10 * Math.sin(s * 0.9 + ph);
      const y = by + 22 * Math.cos(p) + 10 * Math.cos(s * 0.7 + ph);
      ctx.fillRect(Math.round(x), Math.round(y), size, size);
    }
    ctx.restore();
  }, [count, seed, t, clip, alpha, size, speed]);
  return <canvas ref={ref} width={W} height={H} style={{ position: "absolute", inset: 0 }} />;
}

/** Logo lưới chấm của DeNoise (giống icon web). `p` cho từng chấm nở ra lần lượt. */
export function DotMark({ size, p = 1, color = C.frost }: { size: number; p?: number; color?: string }) {
  const dots = [];
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < 4; x++) {
      const i = x + y * 4;
      const local = Math.max(0, Math.min(1, p * 1.6 - i * 0.04));
      const e = EASE(local);
      dots.push(<circle key={i} cx={6 + x * 12} cy={6 + y * 12} r={(1.6 + x) * e} />);
    }
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} fill={color}>
      {dots}
    </svg>
  );
}

export function Wordmark({ scale = 1, opacity = 1, y = 0 }: { scale?: number; opacity?: number; y?: number }) {
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", lineHeight: 1, color: C.frost, fontFamily: SANS, opacity, transform: `translateY(${y}px)` }}>
      <span style={{ fontSize: 92 * scale, fontWeight: 700, fontStretch: "125%", letterSpacing: "-0.02em" }}>Denoise</span>
      <span style={{ marginTop: 12 * scale, fontSize: 30 * scale, fontWeight: 600, letterSpacing: "0.32em" }}>PRODUCTION</span>
    </div>
  );
}

/** Nét vẽ tự kéo: đường SVG hiện dần theo `p`. */
export function Stroke({ d, p, width = 2, color = C.mist, len = 2000 }: { d: string; p: number; width?: number; color?: string; len?: number }) {
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={len} strokeDashoffset={len * (1 - p)} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Hiệu ứng âm thanh (public/sfx, tạo bằng scripts/make-sfx.py). `at` tính theo khung 30 fps của cảnh.
 * Khi thêm giọng nói: hạ SFX_GAIN xuống khoảng 0.4–0.5 để hiệu ứng nằm dưới giọng.
 */
export const SFX_GAIN = 1;
export function Sfx({ name, at, volume = 0.5 }: { name: string; at: number; volume?: number }) {
  const { F } = useT();
  return (
    <Sequence from={F(at)} layout="none">
      <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume * SFX_GAIN} />
    </Sequence>
  );
}
