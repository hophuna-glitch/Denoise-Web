import Link from "next/link";
import { Shot } from "./Shot";
import { Arrow } from "./Mark";
import { sectors, works } from "@/content/site";

// Mosaic không đều: 4 cột desktop, ô cao/ngang xen kẽ; grid-flow-dense lấp ô trống.
const span = { tall: "lg:row-span-2", wide: "lg:col-span-2", square: "" } as const;

export function WorksGrid() {
  return (
    <div className="mt-14 grid auto-rows-[220px] grid-flow-dense gap-4 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
      {works.map((w) => (
        <Link
          key={w.slug}
          href={`/du-an/${w.slug}`}
          className={`group relative overflow-hidden rounded-[18px] ${w.shape === "wide" ? "sm:col-span-2" : ""} ${span[w.shape]}`}
        >
          <Shot
            tone={w.tone}
            sample={w.sample}
            look
            className="absolute inset-0 transition-transform duration-[600ms] [transition-timing-function:var(--ease-out)] group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-[12px] tracking-[0.04em] text-fg/60">
                {sectors[w.sector].short}
                {w.year !== "—" && ` / ${w.year}`}
                {w.status && ` / ${w.status}`}
              </p>
              <p className="mt-1 text-lg font-semibold leading-tight">{w.title}</p>
              <p className="mt-0.5 text-xs text-fg/60">{w.client}</p>
            </div>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-fg text-bg opacity-0 transition-opacity duration-[240ms] group-hover:opacity-100 group-focus-visible:opacity-100">
              <Arrow className="size-4" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
