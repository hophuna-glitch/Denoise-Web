import config from "@payload-config";
import { getPayload } from "payload";
import { cache } from "react";
import { sectors as fallbackSectors, works as fallbackWorks, type SectorKey, type Tone } from "@/content/site";
import type { Design, Media, Price, Project, SiteContent } from "@/payload-types";

// Lớp dữ liệu cho web: đọc từ admin (Payload). Nếu database còn trống, dùng nội dung đã duyệt trong content/site.ts.

export type WorkView = {
  slug: string;
  title: string;
  client: string;
  sector: SectorKey;
  sectorShort: string;
  sectorTitle: string;
  year: string;
  status?: string;
  tone: Tone;
  shape: "wide" | "tall" | "square";
  summary: string;
  credits: string[];
  sample: boolean;
  cover?: string; // ảnh thumbnail (có look chung trên lưới)
  gallery: string[]; // ảnh gốc
  video?: string; // link nhúng YouTube/Vimeo
};

// Khi xuất web tĩnh, ảnh được chép từ thư mục media/ sang out/media/, nên đổi đường dẫn API của Payload thành /media/...
const staticUrl = (u?: string | null) =>
  u && process.env.STATIC_EXPORT === "1" ? u.replace(/^(?:https?:\/\/[^/]+)?\/api\/media\/file\//, "/media/") : (u ?? undefined);

const media = (m: number | Media | null | undefined, size: "thumb" | "large" = "thumb") =>
  m && typeof m === "object" ? staticUrl(m.sizes?.[size]?.url ?? m.url) : undefined;

export function toEmbed(url?: string | null) {
  if (!url) return undefined;
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return undefined;
}

const toView = (p: Project): WorkView => ({
  slug: p.slug || String(p.id),
  title: p.title,
  client: p.client || "",
  sector: p.sector,
  sectorShort: fallbackSectors[p.sector].short,
  sectorTitle: fallbackSectors[p.sector].title,
  year: p.year || "—",
  status: p.status || undefined,
  tone: (p.tone || "steel") as Tone,
  shape: p.shape,
  summary: p.summary || "",
  credits: (p.credits || []).map((c) => c.line),
  sample: Boolean(p.sample),
  cover: media(p.cover),
  gallery: (p.gallery || []).map((g) => media(g, "large")).filter(Boolean) as string[],
  video: toEmbed(p.videoUrl),
});

const fallbackViews: WorkView[] = fallbackWorks.map((w) => ({
  slug: w.slug,
  title: w.title,
  client: w.client,
  sector: w.sector,
  sectorShort: fallbackSectors[w.sector].short,
  sectorTitle: fallbackSectors[w.sector].title,
  year: w.year,
  status: w.status,
  tone: w.tone,
  shape: w.shape,
  summary: w.summary,
  credits: w.role,
  sample: Boolean(w.sample),
  gallery: [],
}));

export const ACCENTS: Record<Design["accent"], string> = {
  sage: "138 154 134",
  champagne: "184 165 138",
  mauve: "156 128 136",
  oxblood: "122 58 61",
};

export const getCms = cache(async () => {
  const payload = await getPayload({ config });
  const [content, design, projects, prices] = await Promise.all([
    payload.findGlobal({ slug: "site-content", depth: 2 }) as Promise<SiteContent>,
    payload.findGlobal({ slug: "design" }) as Promise<Design>,
    payload.find({ collection: "projects", depth: 1, limit: 100, sort: "_order" }),
    // Bảng giá có thể chưa tồn tại trong database cũ (chưa chạy `npm run dev` lần nào sau khi cập nhật): coi như chưa có giá.
    (payload.findGlobal({ slug: "prices" }) as Promise<Price>).catch(() => ({ id: 0, note: "", rows: [] }) as Price),
  ]);
  const works = projects.docs.length ? projects.docs.map(toView) : fallbackViews;
  const bySlug = (p: number | Project | null | undefined) =>
    p && typeof p === "object" ? works.find((w) => w.slug === (p.slug || String(p.id))) : undefined;

  const latest = bySlug(content.latest) ?? works.find((w) => !w.sample) ?? works[0];
  const thumbs = (content.heroThumbs || []).map(bySlug).filter(Boolean) as WorkView[];
  const heroThumbs = thumbs.length ? thumbs : works.filter((w) => w.slug !== latest?.slug && !w.sample).slice(0, 3);

  const sections = (design.sections?.length ? design.sections : [
    { section: "services", show: true },
    { section: "works", show: true },
    { section: "process", show: true },
    { section: "contact", show: true },
  ]) as { section: "services" | "works" | "process" | "contact"; show?: boolean | null }[];

  return {
    content,
    design: {
      font: design.font || "archivo",
      accent: ACCENTS[design.accent || "sage"],
      grain: {
        mode: design.grain?.mode || "water",
        amount: (design.grain?.amount ?? 800) / 100,
        speed: (design.grain?.speed ?? 400) / 100,
        size: (design.grain?.size ?? 32) / 100,
      },
      look: (design.look ?? 100) / 100,
      sections: sections.filter((s) => s.show !== false).map((s) => s.section),
    },
    works,
    prices: {
      note: prices.note || "",
      rows: (prices.rows || []).map((r) => ({ service: r.service, item: r.item, detail: r.detail || "", price: r.price })),
    },
    latest,
    heroThumbs,
    cardImage: (m: number | Media | null | undefined) => media(m),
  };
});

export type Cms = Awaited<ReturnType<typeof getCms>>;
