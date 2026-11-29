import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-3 flex flex-col justify-between gap-4 px-2 pb-8 pt-4 text-xs text-muted sm:flex-row sm:px-6">
      <p>© 2026 {site.name}. Hải Phòng.</p>
      <p>Doanh nghiệp · F&amp;B · Sản phẩm · Sự kiện</p>
    </footer>
  );
}
