// Xuất web tĩnh từ dữ liệu admin trên máy này ra thư mục out/, sẵn sàng đăng lên Cloudflare Pages.
// Chạy: npm run export
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const adminDir = path.join(root, "src/app/(payload)");
const parked = path.join(root, "src/app/_payload-off"); // thư mục bắt đầu bằng _ không thành trang
const out = path.join(root, "out");

if (!fs.existsSync(path.join(root, ".env"))) {
  console.error("Thiếu file .env. Copy .env.example thành .env rồi điền PAYLOAD_SECRET (xem docs/publish-guide.md).");
  process.exit(1);
}

// Trang admin và API cần server nên không xuất tĩnh được: tạm cất đi trong lúc build, xong trả lại.
const restore = () => {
  if (fs.existsSync(parked) && !fs.existsSync(adminDir)) fs.renameSync(parked, adminDir);
};
process.on("SIGINT", () => {
  restore();
  process.exit(130);
});
if (fs.existsSync(parked)) restore();
fs.renameSync(adminDir, parked);

let code = 1;
try {
  fs.rmSync(out, { recursive: true, force: true });
  const r = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: { ...process.env, STATIC_EXPORT: "1", NODE_OPTIONS: "--no-deprecation" },
  });
  code = r.status ?? 1;
} finally {
  restore();
}
if (code !== 0) {
  console.error("\nBuild lỗi, chưa xuất được. Gửi đoạn lỗi phía trên cho người phát triển.");
  process.exit(code);
}

// Ảnh upload trong admin (thư mục media/) -> out/media/
const mediaDir = path.join(root, "media");
if (fs.existsSync(mediaDir)) fs.cpSync(mediaDir, path.join(out, "media"), { recursive: true });

// Cache dài cho file tĩnh trên Cloudflare
fs.writeFileSync(
  path.join(out, "_headers"),
  ["/_next/static/*", "  Cache-Control: public, max-age=31536000, immutable", "/media/*", "  Cache-Control: public, max-age=604800", ""].join("\n"),
);

// Giới hạn của Cloudflare Pages (gói miễn phí): 20.000 file, mỗi file tối đa 25 MB
let files = 0;
const big = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else {
      files++;
      const mb = fs.statSync(p).size / 1048576;
      if (mb > 25) big.push(`${path.relative(out, p)} (${mb.toFixed(1)} MB)`);
    }
  }
};
walk(out);
console.log(`\nĐã xuất web tĩnh vào out/ (${files} file).`);
if (files > 20000) console.warn("Cảnh báo: quá 20.000 file, Cloudflare Pages sẽ từ chối. Giảm số ảnh hoặc chuyển ảnh sang R2.");
if (big.length) console.warn("Cảnh báo: các file sau quá 25 MB, Cloudflare Pages sẽ từ chối. Nén nhỏ rồi up lại trong admin:\n  " + big.join("\n  "));
