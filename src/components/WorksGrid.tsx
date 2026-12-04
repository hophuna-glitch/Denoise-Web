import Link from "next/link";
import { Shot } from "./Shot";
import { Arrow } from "./Mark";
import type { WorkView } from "@/lib/cms";

// Mosaic không đều ngay từ mobile: 2 cột (4 cột ở desktop), ô dọc/ngang/vuông đan xen; grid-flow-dense lấp ô trống.
const span = { tall: "row-span-2", wide: "col-span-2", square: "" } as const;

export function WorksGrid({ works }: { works: WorkView[] }) {
  return (
    <div className="mt-12 grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:mt-14 sm:auto-rows-[220px] sm:gap-4 lg:auto-rows-[260px] lg:grid-cols-4">
      {works.map((w) => (
        <Link key={w.slug} href={`/du-an/${w.slug}`} className={`group relative overflow-hidden rounded-[18px] ${span[w.shape]}`}>
          <Shot
            tone={w.tone}
            sample={w.sample}
            src={w.cover}
            alt={`${w.title}, ${w.client}`}
            look
            className="absolute inset-0 transition-transform duration-[600ms] [transition-timing-function:var(--ease-out)] group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-4 sm:inset-x-4 sm:bottom-4">
            <div>
              <p className="text-[10px] leading-tight tracking-[0.02em] text-fg/60 sm:text-[12px] sm:tracking-[0.04em]">
                {w.sectorShort}
                {w.year !== "—" && ` / ${w.year}`}
                {w.status && <span className="hidden sm:inline">{` / ${w.status}`}</span>}
              </p>
              <p className="mt-1 text-[15px] font-semibold leading-tight sm:text-lg">{w.title}</p>
              <p className="mt-0.5 text-xs text-fg/60">{w.client}</p>
            </div>
            <span className="hidden size-9 shrink-0 place-items-center rounded-full bg-fg text-bg opacity-0 transition-opacity duration-[240ms] group-hover:opacity-100 group-focus-visible:opacity-100 sm:grid">
              <Arrow className="size-4" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
