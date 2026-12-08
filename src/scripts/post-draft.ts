// Nhập bài Markdown do AI viết vào admin dưới dạng BẢN NHÁP (không bao giờ tự đăng).
// Chạy:  npm run payload run src/scripts/post-draft.ts seo-drafts/ten-bai.md [file2.md ...]
//        npm run payload run src/scripts/post-draft.ts seo-drafts        (nhập mọi file .md trong thư mục)
// Bài đã có cùng đường dẫn (slug) thì ghi một bản nháp mới lên bài đó, bài đang đăng không đổi tới khi bấm Đăng.
import fs from "node:fs";
import path from "node:path";
import config from "@payload-config";
import { getPayload } from "payload";
import { slugify } from "../collections/Projects";
import { parseMarkdownPost } from "../collections/posts/fromMarkdown";

const args = process.argv.slice(2).filter((a) => !a.endsWith("post-draft.ts"));
const files = args.flatMap((a) =>
  fs.existsSync(a) && fs.statSync(a).isDirectory()
    ? fs.readdirSync(a).filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "README.md").map((f) => path.join(a, f))
    : [a],
);

if (!files.length) {
  console.log("Cách dùng: npm run payload run src/scripts/post-draft.ts <file.md | thư mục> ...");
  process.exit(1);
}

const payload = await getPayload({ config });
let failed = 0;

for (const file of files) {
  try {
    const raw = fs.readFileSync(file, "utf8");
    const parsed = parseMarkdownPost(raw);
    const slug = slugify(parsed.slug || parsed.title || path.basename(file, ".md"));
    const existing = await payload.find({ collection: "posts", where: { slug: { equals: slug } }, limit: 1, draft: true });
    // Tiêu đề, đường dẫn, SEO lấy từ phần đầu file (hook của bảng Bài viết tự tách)
    const data = { markdown: raw, slug, title: parsed.title || path.basename(file, ".md"), _status: "draft" as const };
    const doc = existing.docs[0]
      ? await payload.update({ collection: "posts", id: existing.docs[0].id, data, draft: true })
      : await payload.create({ collection: "posts", data, draft: true });
    console.log(`✓ ${existing.docs[0] ? "Cập nhật nháp" : "Tạo nháp"}: ${doc.title}  →  /admin/collections/posts/${doc.id}`);
  } catch (e) {
    failed++;
    console.error(`✗ ${file}: ${e instanceof Error ? e.message : e}`);
  }
}

console.log(failed ? `\nXong, ${failed} file lỗi.` : "\nXong. Vào admin › Bài viết để đọc duyệt, gắn ảnh rồi bấm Đăng.");
process.exit(failed ? 1 : 0);
