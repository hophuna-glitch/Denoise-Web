// Lượt đăng tự động: đăng các bài đã duyệt tới lượt, rồi deploy web tĩnh lên tên miền.
// Chạy: node scripts/seo-publish.mjs [--thu]
// Đặt lịch trên máy văn phòng: xem docs/seo-guide.md, mục “Chạy tự động”.
import fs from "node:fs";
import path from "node:path";
import { log, portBusy, root, run } from "./seo-lib.mjs";

const dryRun = process.argv.includes("--thu");
const port = Number(process.env.ADMIN_PORT || 3000);

if (!dryRun && (await portBusy(port))) {
  log(`Bỏ lượt đăng: admin đang mở (cổng ${port}). Tắt cửa sổ npm run dev rồi lượt sau sẽ đăng.`);
  process.exit(0);
}

const r = run("npm", ["run", "payload", "--", "run", "src/scripts/publish-due.ts"], { capture: true, env: dryRun ? { SEO_THU: "1" } : {} });
if (r.code !== 0) {
  log("Lượt đăng lỗi khi đọc admin. Xem thông báo phía trên.");
  process.exit(1);
}
const published = Number(r.out.match(/SO_BAI_DA_DANG=(\d+)/)?.[1] ?? 0);
if (dryRun) process.exit(0);
for (const l of r.out.split("\n").filter((l) => /^[✓✗!]/.test(l))) log(l);
if (!published) {
  log("Không có bài nào tới lượt đăng.");
  process.exit(0);
}

const deploy = path.join(root, "scripts", "deploy.mjs");
if (!fs.existsSync(deploy)) {
  log(`Đã đăng ${published} bài trong admin nhưng nhánh này chưa có lệnh deploy (có sau khi gộp nhánh seo-services). Web trên tên miền chưa đổi.`);
  process.exit(0);
}
const d = run("node", [deploy]);
log(d.code === 0 ? `Đã đăng ${published} bài và deploy xong.` : `Đã đăng ${published} bài trong admin nhưng deploy LỖI. Chạy lại: npm run deploy`);
process.exit(d.code);
