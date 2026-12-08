import config from "@payload-config";
import { getPayload } from "payload";
import { cache } from "react";
import { sectors, type SectorKey, type Tone } from "@/content/site";
import type { Media, Post, Project } from "@/payload-types";

// Lớp dữ liệu bài viết cho web: chỉ đọc bài đã đăng.

// Cùng biến môi trường với lib/seo.ts ở nhánh seo-services. Khi gộp nhánh, thay bằng abs() của file đó.
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://denoiseproduction.vn").replace(/\/$/, "");
export const postUrl = (slug: string) => `${SITE_URL}/bai-viet/${slug}`;

export type PostView = {
  slug: string;
  title: string;
  excerpt: string;
  sector?: SectorKey;
  sectorTitle?: string;
  tone: Tone;
  cover?: string;
  coverAlt: string;
  publishedAt?: string;
  updatedAt: string;
  metaTitle?: string;
  metaDescription?: string;
  content: Post["content"];
  related: { slug: string; title: string }[];
};

const img = (m: number | Media | null | undefined, size: "thumb" | "large") =>
  m && typeof m === "object" ? (m.sizes?.[size]?.url ?? m.url ?? undefined) : undefined;

const toView = (p: Post, size: "thumb" | "large"): PostView => ({
  slug: p.slug || String(p.id),
  title: p.title,
  excerpt: p.excerpt || "",
  sector: p.sector ?? undefined,
  sectorTitle: p.sector ? sectors[p.sector].title : undefined,
  tone: p.sector ? sectors[p.sector].tone : "steel",
  cover: img(p.cover, size),
  coverAlt: (p.cover && typeof p.cover === "object" && p.cover.alt) || "",
  publishedAt: p.publishedAt ?? undefined,
  updatedAt: p.updatedAt,
  metaTitle: p.seo?.metaTitle || undefined,
  metaDescription: p.seo?.metaDescription || undefined,
  content: p.content,
  related: (p.relatedProjects || [])
    .filter((r): r is Project => typeof r === "object" && !r.sample)
    .map((r) => ({ slug: r.slug || String(r.id), title: r.title })),
});

const published = { _status: { equals: "published" as const } };

export const getPosts = cache(async (): Promise<PostView[]> => {
  const payload = await getPayload({ config });
  const res = await payload.find({ collection: "posts", where: published, sort: "-publishedAt", depth: 1, limit: 500 });
  return res.docs.map((p) => toView(p, "thumb"));
});

export const getPost = cache(async (slug: string): Promise<PostView | undefined> => {
  const payload = await getPayload({ config });
  const res = await payload.find({
    collection: "posts",
    where: { and: [published, { slug: { equals: slug } }] },
    depth: 2,
    limit: 1,
  });
  return res.docs[0] ? toView(res.docs[0], "large") : undefined;
});

// Ngày kiểu "08/12/2026"
export const formatDate = (iso?: string) =>
  iso ? new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(new Date(iso)) : "";

// Để gắn vào sitemap.ts của nhánh seo-services khi gộp: ...(await postSitemapEntries())
export async function postSitemapEntries() {
  return (await getPosts()).map((p) => ({
    url: postUrl(p.slug),
    lastModified: new Date(p.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
}
