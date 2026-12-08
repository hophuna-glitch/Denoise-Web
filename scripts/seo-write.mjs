// Lượt viết tự động: Claude Code (đăng nhập bằng gói Claude Pro, không cần API) đọc hàng chờ chủ đề + tư liệu,
// viết bài và nhập vào admin dưới dạng BẢN NHÁP. Không bao giờ đăng.
// Chạy: node scripts/seo-write.mjs [số bài, mặc định 1]
// Cần: cài Claude Code và đăng nhập một lần trên máy này (xem docs/seo-guide.md, mục “Chạy tự động”).
import fs from "node:fs";
import { ensureFromTemplate, log, run } from "./seo-lib.mjs";

const n = Math.min(3, Math.max(1, Number(process.argv[2]) || 1));
const topics = ensureFromTemplate("seo/chu-de.md");
const sources = ensureFromTemplate("seo/nguon.md");

if (run("claude", ["--version"], { capture: true }).code !== 0) {
  log("Chưa cài Claude Code trên máy này. Xem docs/seo-guide.md, mục “Chạy tự động”.");
  process.exit(1);
}

// Thư mục tư liệu khai trong seo/nguon.md (đường dẫn đặt trong dấu `...`) → cho Claude đọc
const dirs = [...fs.readFileSync(sources, "utf8").matchAll(/`([^`\n]+)`/g)]
  .map((m) => m[1].trim())
  .filter((p) => fs.existsSync(p) && fs.statSync(p).isDirectory());
if (!dirs.length) log("Chưa khai thư mục tư liệu nào tồn tại trong seo/nguon.md. AI chỉ dùng được dữ liệu trong admin.");

const prompt = `Làm theo skill seo-writer (.claude/skills/seo-writer/SKILL.md): viết ${n} bài nháp từ hàng chờ trong seo/chu-de.md. Không đăng bài, không sửa code.`;
const allowed = [
  "Read",
  "Glob",
  "Grep",
  "Edit(seo-drafts/**)",
  "Edit(seo/chu-de.md)",
  "Bash(npm run payload run src/scripts/seo-context.ts)",
  "Bash(npm run payload run src/scripts/post-draft.ts *)",
];

log(`Bắt đầu lượt viết: ${n} bài. Tư liệu: ${dirs.join(", ") || "(chỉ admin)"}.`);
const r = run(
  "claude",
  ["-p", prompt, "--permission-mode", "dontAsk", "--allowedTools", ...allowed, ...dirs.flatMap((d) => ["--add-dir", d])],
  { capture: true },
);
log(r.code === 0 ? `Xong lượt viết. Kết quả:\n${r.out.trim()}` : "Lượt viết lỗi (hết lượt dùng gói Pro, mất mạng hoặc chưa đăng nhập). Xem thông báo phía trên.");
log(`Hàng chờ chủ đề: ${topics}`);
process.exit(r.code);
