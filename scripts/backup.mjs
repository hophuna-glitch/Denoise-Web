// Sao lưu dữ liệu admin (database + ảnh) thành 1 file nén trong thư mục backups/.
// Chạy: npm run backup  → rồi cất file .tgz lên Google Drive.
import { spawnSync } from "node:child_process";
import fs from "node:fs";

const items = fs.readdirSync(".").filter((f) => f.startsWith("denoise.db"));
if (fs.existsSync("media")) items.push("media");
if (!items.length) {
  console.error("Không thấy denoise.db hay thư mục media trong thư mục này.");
  process.exit(1);
}
fs.mkdirSync("backups", { recursive: true });
const d = new Date();
const p = (n) => String(n).padStart(2, "0");
const file = `backups/denoise-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.tgz`;
const r = spawnSync("tar", ["-czf", file, ...items], { stdio: "inherit" });
if (r.status !== 0) process.exit(r.status ?? 1);
console.log(`Đã sao lưu: ${file} (${(fs.statSync(file).size / 1048576).toFixed(1)} MB). Cất file này lên Google Drive.`);
