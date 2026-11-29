// Nạp nội dung đã duyệt (content/site.ts) vào admin. Chạy: npm run seed
// Chỉ thêm dự án khi bảng còn trống, nên chạy lại không bị nhân đôi.
import config from "@payload-config";
import { getPayload } from "payload";
import { works } from "./content/site";

const payload = await getPayload({ config });

const existing = await payload.count({ collection: "projects" });
if (existing.totalDocs === 0) {
  for (const w of works) {
    await payload.create({
      collection: "projects",
      data: {
        title: w.title,
        slug: w.slug,
        client: w.client,
        sector: w.sector,
        year: w.year === "—" ? undefined : w.year,
        status: w.status,
        shape: w.shape,
        summary: w.summary,
        credits: w.role.map((line) => ({ line })),
        sample: Boolean(w.sample),
        tone: w.tone,
      },
    });
  }
  payload.logger.info(`Đã nạp ${works.length} dự án.`);
} else payload.logger.info(`Bỏ qua dự án: đã có ${existing.totalDocs}.`);

// Lưu nội dung trang và thiết kế với giá trị mặc định (đã duyệt), chọn thẻ "Mới nhất" và 3 ảnh nhỏ ở hero.
const all = await payload.find({ collection: "projects", limit: 100, sort: "_order" });
const id = (slug: string) => all.docs.find((d) => d.slug === slug)?.id;
const site = await payload.findGlobal({ slug: "site-content" });
await payload.updateGlobal({
  slug: "site-content",
  data: {
    ...site,
    latest: site.latest ?? id("mercedes-benz-roadshow"),
    heroThumbs: site.heroThumbs?.length ? site.heroThumbs : (["union-marina", "pull-up-in-my-mind", "os-street-jam"].map(id).filter(Boolean) as number[]),
  },
});
const design = await payload.findGlobal({ slug: "design" });
await payload.updateGlobal({ slug: "design", data: design });
payload.logger.info("Đã lưu nội dung trang chủ và thiết kế.");
process.exit(0);
