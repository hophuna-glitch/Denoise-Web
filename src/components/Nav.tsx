import Link from "next/link";
import { nav } from "@/content/site";
import { Pill } from "./Pill";
import { Wordmark } from "./Mark";

// Menu chỉ hiện link tới các khu đang bật trong admin (Thiết kế > Các khu).
export function Nav({ city = "Hải Phòng", sections, grid = false }: { city?: string; sections?: string[]; grid?: boolean }) {
  // Theo đúng thứ tự các khu trong admin
  const id = (href: string) => href.replace("/#", "");
  const links = sections ? sections.map((sec) => nav.find((n) => id(n.href) === sec)).filter((n): n is (typeof nav)[number] => Boolean(n)) : nav;
  return (
    <header className={`relative z-20 ${grid ? "px-4 py-4 sm:px-8 sm:py-6 lg:px-14" : "p-4 sm:p-6"}`}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-8">
          <Link href="/" className={`press rounded-full px-5 py-2.5 ${grid ? "glass-a text-[#f0f5f7]" : "bg-fg text-bg"}`}>
            <Wordmark />
          </Link>
          <nav className="hidden gap-7 text-sm md:flex" aria-label="Chính">
            {links.map((n) => (
              <Link key={n.href} href={n.href} className="text-fg/85 transition-colors duration-[240ms] hover:text-fg">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="hidden text-sm leading-tight text-fg/85 lg:block">
          <p>{city}</p>
          <p className="text-fg/60">Studio · Set · On location</p>
        </div>
        <Pill href="/#contact" variant={grid ? "glassA" : "primary"}>Nhận báo giá</Pill>
      </div>
      <nav className="mt-4 flex gap-6 text-sm md:hidden" aria-label="Chính (di động)">
        {links.map((n) => (
          <Link key={n.href} href={n.href} className="text-fg/85">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
