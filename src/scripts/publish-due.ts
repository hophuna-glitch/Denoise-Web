// Đăng dần các bài ĐÃ DUYỆT (không bao giờ đăng bài chưa tích “Đã có người đọc duyệt”).
// - Bài có “Hẹn ngày đăng” đã tới: đăng hết.
// - Bài đã duyệt, để trống ngày: hàng chờ, mỗi lượt đăng tối đa SEO_MAX_PER_RUN bài (mặc định 1), bài duyệt sớm đăng trước.
// - Bài còn chữ [CẦN BỔ SUNG]: bỏ qua, báo lại.
// Chạy:  npm run payload run src/scripts/publish-due.ts   (SEO_THU=1: chỉ in ra, không đăng)
// Thường không chạy tay mà qua scripts/seo-publish.mjs (đăng xong tự deploy).
import config from "@payload-config";
import { getPayload } from "payload";

// Lệnh `payload run` không chuyển cờ --thu vào script, nên chạy thử dùng biến môi trường
const dryRun = process.env.SEO_THU === "1";
const max = Math.max(0, Number(process.env.SEO_MAX_PER_RUN ?? 1));
const now = Date.now();

const payload = await getPayload({ config });
const { docs } = await payload.find({
  collection: "posts",
  draft: true,
  where: { and: [{ _status: { equals: "draft" } }, { reviewed: { equals: true } }] },
  sort: "updatedAt",
  limit: 200,
  depth: 0,
});

const unfinished = docs.filter((d) => JSON.stringify(d.content ?? "").includes("CẦN BỔ SUNG"));
const ready = docs.filter((d) => !unfinished.includes(d));
const dated = ready
  .filter((d) => d.publishOn && new Date(d.publishOn).getTime() <= now)
  .sort((a, b) => +new Date(a.publishOn!) - +new Date(b.publishOn!));
const queue = ready.filter((d) => !d.publishOn).slice(0, Math.max(0, max - dated.length));
const due = [...dated, ...queue];

for (const d of unfinished) console.warn(`! Bỏ qua (còn [CẦN BỔ SUNG]): ${d.title}`);
const waiting = ready.length - due.length;

let published = 0;
for (const d of due) {
  if (dryRun) {
    console.log(`(thử) Sẽ đăng: ${d.title}  →  /bai-viet/${d.slug}`);
    continue;
  }
  try {
    await payload.update({ collection: "posts", id: d.id, data: { _status: "published" } });
    published++;
    console.log(`✓ Đã đăng: ${d.title}  →  /bai-viet/${d.slug}`);
  } catch (e) {
    console.error(`✗ ${d.title}: ${e instanceof Error ? e.message : e}`);
  }
}

console.log(`Còn ${waiting} bài đã duyệt đang chờ lượt.`);
// Dòng này để scripts/seo-publish.mjs đọc, đừng đổi chữ
console.log(`SO_BAI_DA_DANG=${published}`);
process.exit(0);
