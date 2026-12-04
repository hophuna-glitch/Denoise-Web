import type { Tone } from "@/content/site";

// Placeholder thay cho ảnh/video thật: trường màu mờ + hạt. Màu lấy từ tông footage thật của studio.
const tones: Record<Tone, string> = {
  steel:
    "radial-gradient(60% 75% at 62% 38%, #4f7389 0%, transparent 62%), radial-gradient(50% 60% at 20% 78%, #1b3340 0%, transparent 70%), linear-gradient(160deg, #0f1c24, #05090c)",
  ember:
    "radial-gradient(60% 80% at 35% 40%, #e2553a 0%, transparent 62%), radial-gradient(50% 70% at 78% 70%, #6e1f22 0%, transparent 70%), linear-gradient(120deg, #2a0f10, #0e0505)",
  dusk:
    "radial-gradient(55% 70% at 50% 32%, #6a45d0 0%, transparent 60%), radial-gradient(45% 60% at 18% 82%, #b8473a 0%, transparent 65%), linear-gradient(160deg, #150d28, #06040b)",
  amber:
    "radial-gradient(60% 75% at 38% 42%, #e08a2e 0%, transparent 62%), radial-gradient(50% 65% at 80% 72%, #6b3a12 0%, transparent 70%), linear-gradient(130deg, #2a1708, #0e0803)",
  sand:
    "radial-gradient(60% 70% at 42% 40%, #e9d6b4 0%, transparent 62%), radial-gradient(50% 60% at 82% 76%, #a98550 0%, transparent 70%), linear-gradient(140deg, #3a2b19, #15100a)",
  moss:
    "radial-gradient(55% 70% at 45% 42%, #8a9150 0%, transparent 62%), radial-gradient(45% 60% at 80% 72%, #3d4720 0%, transparent 70%), linear-gradient(140deg, #1d210e, #090a05)",
};

export function Shot({
  tone,
  sample = false,
  look = false,
  src,
  alt = "",
  priority = false,
  className = "",
  children,
}: {
  tone: Tone;
  sample?: boolean;
  /** Áp look chung của studio (chỉ dùng cho thumbnail, không dùng ở trang chi tiết/video). */
  look?: boolean;
  /** Ảnh thật. Khi chưa có, hiển thị khối màu thay chỗ. */
  src?: string;
  /** Mô tả ảnh (SEO, trình đọc màn hình). Để trống nếu ảnh chỉ trang trí. */
  alt?: string;
  /** Ảnh đầu trang (nhìn thấy ngay): tải ngay, không đợi cuộn. */
  priority?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const positioned = /\babsolute\b/.test(className) ? "" : "relative";
  return (
    <div className={`shot overflow-hidden ${look ? "look" : ""} ${positioned} ${className}`} style={{ background: tones[tone] }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img className="cover" src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" />}
      {look && <i className="tint" aria-hidden />}
      {/* Hạt chỉ phủ khối màu thay chỗ và thumbnail có look chung; ảnh gốc giữ nguyên */}
      {(!src || look) && <div className="grain" aria-hidden />}
      {sample && (
        <span className="sample-tag absolute right-3 top-3 z-10 rounded-full border border-white/25 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70 backdrop-blur">
          Mẫu
        </span>
      )}
      {children}
    </div>
  );
}
