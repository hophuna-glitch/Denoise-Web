// Xếp lịch đăng trước cho các bài đã duyệt (xem src/scripts/seo-schedule.ts).
// Chạy: node scripts/seo-schedule.mjs [--ngay 30] [--moi-tuan 2] [--thu]
//   --ngay N      xếp lịch cho N ngày tới (mặc định 30; 7 = trước một tuần)
//   --moi-tuan N  đăng N bài mỗi tuần, 1 đến 5 (mặc định 2: thứ 3 và thứ 6)
//   --thu         chỉ in lịch dự kiến, không ghi
import { log, run } from "./seo-lib.mjs";

const args = process.argv.slice(2);
const val = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const env = {};
if (val("--ngay")) env.SEO_NGAY = val("--ngay");
if (val("--moi-tuan")) env.SEO_MOI_TUAN = val("--moi-tuan");
if (args.includes("--thu")) env.SEO_THU = "1";

const r = run("npm", ["run", "payload", "--", "run", "src/scripts/seo-schedule.ts"], { capture: true, env });
if (r.code !== 0) {
  log("Xếp lịch lỗi khi đọc admin. Xem thông báo phía trên.");
  process.exit(1);
}
if (!args.includes("--thu")) {
  for (const l of r.out.split("\n").filter((l) => /^[✓✗!]/.test(l))) log(l);
  log(`Đã xếp lịch ${r.out.match(/SO_BAI_DA_LEN_LICH=(\d+)/)?.[1] ?? 0} bài.`);
}
