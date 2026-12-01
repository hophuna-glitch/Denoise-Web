// Xuất web tĩnh rồi đăng lên Cloudflare Pages. Lần đầu sẽ mở trình duyệt để đăng nhập Cloudflare.
// Chạy: npm run deploy
import { spawnSync } from "node:child_process";

try { process.loadEnvFile?.(".env"); } catch {}
const project = process.env.CF_PAGES_PROJECT || "denoise-production";
const run = (cmd, args) => spawnSync(cmd, args, { stdio: "inherit", shell: process.platform === "win32" }).status ?? 1;

if (run("node", ["scripts/export.mjs"]) !== 0) process.exit(1);
const code = run("npx", ["--yes", "wrangler", "pages", "deploy", "out", `--project-name=${project}`, "--branch=main", "--commit-dirty=true"]);
if (code !== 0) {
  console.error("\nĐăng lên Cloudflare chưa được. Nếu báo chưa đăng nhập, chạy: npx wrangler login");
  process.exit(code);
}
console.log("\nĐã đăng xong. Mở tên miền để xem (có thể chờ 1 phút để cache cập nhật).");
