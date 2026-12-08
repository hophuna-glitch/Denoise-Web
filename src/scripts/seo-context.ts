// Gom thông tin có sẵn trong admin cho AI viết bài: dự án thật (không lấy dự án mẫu) và các bài đã có.
// Chạy:  npm run payload run src/scripts/seo-context.ts      → ghi seo-drafts/_boi-canh.md (không lên git)
import fs from "node:fs";
import path from "node:path";
import config from "@payload-config";
import { getPayload } from "payload";
import { sectorOptions } from "../collections/options";

const out = path.resolve("seo-drafts/_boi-canh.md");
const label = (v?: string | null) => sectorOptions.find((o) => o.value === v)?.label ?? "";
const oneLine = (s?: string | null) => (s || "").replace(/\s+/g, " ").trim();

const payload = await getPayload({ config });

const projects = await payload.find({
  collection: "projects",
  where: { sample: { not_equals: true } },
  sort: "-updatedAt",
  limit: 200,
  depth: 0,
});
const posts = await payload.find({ collection: "posts", draft: true, sort: "-updatedAt", limit: 500, depth: 0 });

const lines = [
  "# Bối cảnh có sẵn trong admin",
  "",
  `Tạo lúc ${new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}. File tự sinh, đừng sửa tay.`,
  "Chỉ dự án thật (đã tắt ô Dự án mẫu). Đây là thông tin đã công khai trên web, được phép nhắc trong bài.",
  "",
  `## Dự án thật (${projects.docs.length})`,
  "",
];
if (!projects.docs.length) lines.push("Chưa có dự án thật nào trong admin. Không được lấy dự án làm ví dụ.", "");
for (const p of projects.docs) {
  lines.push(`### ${p.title}`);
  const meta = [p.client && `Khách: ${p.client}`, label(p.sector) && `Lĩnh vực: ${label(p.sector)}`, p.year && `Năm: ${p.year}`, p.status]
    .filter(Boolean)
    .join(" · ");
  if (meta) lines.push(meta);
  lines.push(`Trang dự án: /du-an/${p.slug}`);
  if (p.summary) lines.push("", oneLine(p.summary));
  const credits = (p.credits || []).map((c) => c.line).filter(Boolean);
  if (credits.length) lines.push("", `Ê-kíp / hạng mục: ${credits.join("; ")}`);
  lines.push("");
}

lines.push(`## Bài viết đã có (${posts.docs.length})`, "", "Không viết trùng chủ đề hoặc trùng từ khóa chính với các bài dưới.", "");
for (const p of posts.docs) {
  const state = p._status === "published" ? "đã đăng" : p.reviewed ? "đã duyệt, chờ đăng" : "nháp";
  lines.push(`- ${p.title} — /bai-viet/${p.slug} — từ khóa: ${p.seo?.focusKeyword || "?"} — ${state}`);
}
lines.push("");

fs.writeFileSync(out, lines.join("\n"));
console.log(`✓ Đã ghi ${path.relative(process.cwd(), out)}: ${projects.docs.length} dự án thật, ${posts.docs.length} bài.`);
process.exit(0);
