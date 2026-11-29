import { site } from "@/content/site";
import { Wordmark } from "./Mark";

export function Footer() {
  return (
    <footer className="mt-3 flex flex-col justify-between gap-6 px-2 pb-10 pt-6 text-sm text-muted sm:flex-row sm:px-6">
      <div className="text-fg">
        <Wordmark />
      </div>
      <p className="max-w-md">{site.address}</p>
      <p>
        <a href={site.instagramHref} className="transition-colors duration-[240ms] hover:text-fg">
          Instagram @{site.instagram}
        </a>
        <br />© 2026 {site.name}
      </p>
    </footer>
  );
}
