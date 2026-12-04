import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { getCms } from "@/lib/cms";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { works } = await getCms();
  const now = new Date();
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: abs("/bao-gia"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...services.map((s) => ({ url: abs(`/dich-vu/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...works.filter((w) => !w.sample).map((w) => ({ url: abs(`/du-an/${w.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
