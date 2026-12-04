import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-3 flex flex-col justify-between gap-4 px-2 pb-8 pt-4 text-xs text-muted sm:flex-row sm:px-6">
      <p>© 2026 {site.name}. Hải Phòng.</p>
      <nav aria-label="Dịch vụ" className="flex flex-wrap gap-x-5 gap-y-1">
        {services.map((s) => (
          <Link key={s.slug} href={`/dich-vu/${s.slug}`} className="transition-colors duration-[240ms] hover:text-fg">
            {s.nav}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
