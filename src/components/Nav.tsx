import Link from "next/link";
import { nav, site } from "@/content/site";
import { Pill } from "./Pill";
import { Wordmark } from "./Mark";

export function Nav({ overlay = false }: { overlay?: boolean }) {
  return (
    <header className={`${overlay ? "absolute inset-x-0 top-0 z-20" : "relative"} px-4 pt-4 sm:px-6 sm:pt-6`}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-10">
          <Link href="/" className="press rounded-full bg-fg px-5 py-2.5 text-bg">
            <Wordmark />
          </Link>
          <nav className="hidden gap-8 text-sm md:flex" aria-label="Chính">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="text-fg/85 transition-colors duration-[240ms] hover:text-fg">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <a href={site.phoneHref} className="hidden text-sm text-fg/85 transition-colors duration-[240ms] hover:text-fg lg:block">
            {site.phone}
          </a>
          <Pill href="/#contact">Gửi brief</Pill>
        </div>
      </div>
      <nav className="mt-4 flex gap-6 text-sm md:hidden" aria-label="Chính (di động)">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="text-fg/85">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
