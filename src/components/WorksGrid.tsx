"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Shot } from "./Shot";
import { Arrow } from "./Mark";
import { sectors, works, type SectorKey } from "@/content/site";

const filters: { key: "all" | SectorKey; label: string }[] = [
  { key: "all", label: "Tất cả" },
  { key: "corporate", label: sectors.corporate.short },
  { key: "fnb", label: sectors.fnb.short },
  { key: "product", label: sectors.product.short },
  { key: "event", label: sectors.event.short },
  { key: "music", label: sectors.music.short },
];

// Mosaic không đều: 4 cột desktop, ô cao/ngang xen kẽ. grid-flow-dense để lấp ô trống khi lọc.
const span = { tall: "lg:row-span-2", wide: "lg:col-span-2", square: "" } as const;

export function WorksGrid() {
  const [active, setActive] = useState<"all" | SectorKey>("all");
  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<"all" | SectorKey>).detail);
    window.addEventListener("works-filter", on);
    return () => window.removeEventListener("works-filter", on);
  }, []);
  const list = works.filter((w) => active === "all" || w.sector === active);

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Lọc dự án theo lĩnh vực">
        {filters.map((f) => (
          <button key={f.key} type="button" className="chip press" aria-pressed={active === f.key} onClick={() => setActive(f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid auto-rows-[240px] grid-flow-dense gap-3 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
        {list.map((w) => (
          <Link
            key={w.slug}
            href={`/du-an/${w.slug}`}
            className={`group relative overflow-hidden rounded-[var(--r-card)] ${w.shape === "wide" ? "sm:col-span-2" : ""} ${span[w.shape]}`}
          >
            <Shot
              tone={w.tone}
              sample={w.sample}
              look
              className="absolute inset-0 transition-transform duration-[600ms] [transition-timing-function:var(--ease-out)] group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
              <div>
                <p className="t-label !text-fg/60">
                  {sectors[w.sector].short}
                  {w.year !== "—" && ` / ${w.year}`}
                  {w.status && ` / ${w.status}`}
                </p>
                <p className="t-h3 mt-1.5">{w.title}</p>
                <p className="mt-0.5 text-sm text-fg/65">{w.client}</p>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-fg text-bg opacity-0 transition-opacity duration-[240ms] group-hover:opacity-100 group-focus-visible:opacity-100">
                <Arrow className="size-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
