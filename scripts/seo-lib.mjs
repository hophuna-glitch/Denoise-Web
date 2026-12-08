// Dùng chung cho seo-write.mjs và seo-publish.mjs.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";

export const root = process.cwd();
export const logFile = path.join(root, "seo-drafts", "_nhat-ky.log");
const win = process.platform === "win32";

// Ghi ra màn hình và vào nhật ký (seo-drafts/_nhat-ky.log, không lên git)
export const log = (msg) => {
  const line = `[${new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}] ${msg}`;
  console.log(line);
  fs.mkdirSync(path.dirname(logFile), { recursive: true });
  fs.appendFileSync(logFile, line + "\n");
};

// Windows cần shell để chạy npm/claude (.cmd), nên tự đặt ngoặc kép cho tham số có dấu cách hoặc ký tự đặc biệt
const quote = (a) => (win && /[\s()&|<>^"*]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a);

// Chạy lệnh, hiện kết quả ra màn hình, trả về { code, out }
export const run = (cmd, args, { capture = false, env = {} } = {}) => {
  const r = spawnSync(cmd, win ? args.map(quote) : args, {
    shell: win,
    env: { ...process.env, ...env },
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: capture ? ["inherit", "pipe", "inherit"] : "inherit",
  });
  if (capture && r.stdout) process.stdout.write(r.stdout);
  return { code: r.status ?? 1, out: r.stdout || "", error: r.error };
};

// Admin (npm run dev) đang mở thì không xuất web tĩnh được: cùng dùng thư mục .next và trang admin bị cất tạm khi xuất.
export const portBusy = (port) =>
  new Promise((resolve) => {
    const s = net.connect({ port, host: "127.0.0.1" });
    s.once("connect", () => (s.destroy(), resolve(true)));
    s.once("error", () => resolve(false));
  });

export const ensureFromTemplate = (file) => {
  const target = path.join(root, file);
  const tpl = target.replace(/\.md$/, ".mau.md");
  if (!fs.existsSync(target) && fs.existsSync(tpl)) fs.copyFileSync(tpl, target);
  return target;
};
