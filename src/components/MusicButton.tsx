"use client";

import { Arrow } from "./Mark";
import { pickSector } from "./SectorCards";

export function MusicButton() {
  return (
    <button type="button" onClick={() => pickSector("music")} className="pill pill-glass press">
      Xem MV &amp; văn hóa
      <span className="pill-dot">
        <Arrow className="size-4" />
      </span>
    </button>
  );
}
