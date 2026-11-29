"use client";

import { Shot } from "./Shot";
import { sectorCards, sectors } from "@/content/site";

// Cách bấm thẻ: gửi sự kiện cho WorksGrid lọc theo lĩnh vực, rồi cuộn tới khu Dự án.
export function pickSector(key: string) {
  window.dispatchEvent(new CustomEvent("works-filter", { detail: key }));
  document.getElementById("works")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Độ lệch so le chỉ áp từ 1024px trở lên
const offset = ["lg:mt-24", "", "lg:mt-40", "lg:mt-12"];

export function SectorCards() {
  return (
    <div className="mt-16 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {sectorCards.map((c, i) => {
        const s = sectors[c.key];
        return (
          <button
            key={c.key}
            type="button"
            onClick={() => pickSector(c.key)}
            aria-label={`Xem dự án ${s.title}`}
            className={`group press block w-full text-left ${offset[i]}`}
          >
            <Shot tone={s.tone} sample look className="aspect-[3/4] rounded-[20px] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:scale-[0.985]">
              <span className="absolute left-4 top-4 z-10 rounded-full border border-white/30 px-3 py-1 text-xs backdrop-blur">{c.kicker}</span>
              <p className="absolute inset-x-4 bottom-4 z-10 text-sm leading-snug text-fg/90">{s.lead}</p>
            </Shot>
            <h3 className="mt-5 text-2xl font-semibold uppercase leading-none tracking-[-0.02em]" style={{ fontStretch: "112%" }}>
              {s.title}
            </h3>
            <p className="mt-1.5 text-[13px] text-muted">{c.en}</p>
            <ul className="mt-3.5 grid gap-1 text-sm text-fg/75">
              {s.deliverables.map((d) => (
                <li key={d}>
                  <span className="text-muted">+ </span>
                  {d}
                </li>
              ))}
            </ul>
          </button>
        );
      })}
    </div>
  );
}
