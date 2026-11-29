"use client";

import { useEffect, useRef } from "react";
import { startGrainTray } from "./grainTray";

// Hạt ở hero. "water" = khay nước: hạt trắng tròn cố định, nghiêng theo chuột / điện thoại, không ra khỏi khung.
// "drift" = 2 lớp chấm trôi đều (CSS). "off" = tắt. Thông số chỉnh trong admin: Thiết kế > Hạt ở hero.
export function HeroGrain({
  mode = "water",
  amount = 1.5,
  speed = 4,
  size = 0.5,
}: {
  mode?: "water" | "drift" | "off";
  amount?: number; // độ dày hạt (0.25–3)
  speed?: number;
  size?: number; // 1 = 100%, 2 = 200%
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = host.current;
    const cv = canvas.current;
    if (!el || !cv) return;

    // Lớp hạt mờ dần khi cuộn qua hero
    const fade = () => {
      const p = Math.min(1, (window.scrollY || 0) / (window.innerHeight * 0.7));
      el.style.setProperty("--grain", (1 - 0.9 * p).toFixed(3));
    };
    fade();
    window.addEventListener("scroll", fade, { passive: true });

    let tray: ReturnType<typeof startGrainTray> = null;
    if (mode === "water") {
      const hero = (el.closest(".hero-a") as HTMLElement) || el;
      tray = startGrainTray(hero, cv, { size, density: amount, speed });
      if (tray) el.classList.add("gl");
    }
    return () => {
      window.removeEventListener("scroll", fade);
      tray?.stop();
      el.classList.remove("gl");
    };
  }, [mode, amount, speed, size]);

  if (mode === "off") return null;
  return (
    <div ref={host} className="hero-grain" aria-hidden>
      <canvas ref={canvas} className="grain-gl" />
    </div>
  );
}
