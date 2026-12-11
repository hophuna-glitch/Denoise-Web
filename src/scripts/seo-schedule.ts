// Xếp lịch đăng trước cho các bài ĐÃ DUYỆT mà chưa có “Hẹn ngày đăng”: rải đều lên các ngày sắp tới.
// Không ưu tiên chủ đề: bài nào được duyệt trước thì có lịch sớm hơn. Hết bài thì ngày đó để trống, không đăng gì thay.
// Không đụng bài chưa duyệt, bài còn [CẦN BỔ SUNG], hay bài đã có ngày hẹn (giữ nguyên ngày của người đặt).
// Chạy:  node scripts/seo-schedule.mjs [--ngay 30] [--moi-tuan 2] [--thu]
// Hoặc:  SEO_NGAY=30 SEO_MOI_TUAN=2 npm run payload run src/scripts/seo-schedule.ts   (SEO_THU=1: chỉ in ra, không ghi)
import config from "@payload-config";
import { getPayload } from "payload";

const dryRun = process.env.SEO_THU === "1";
const days = Math.min(120, Math.max(1, Number(process.env.SEO_NGAY ?? 30)));
const perWeek = Math.min(5, Math.max(1, Number(process.env.SEO_MOI_TUAN ?? 2)));

// Thứ trong tuần được đăng, theo số bài mỗi tuần (0 = Chủ nhật, 1 = thứ 2, ..., 6 = thứ 7)
const WEEKDAYS: Record<number, number[]> = { 1: [2], 2: [2, 5], 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5] };
const allowed = new Set(WEEKDAYS[perWeek]);
const WD = ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];

// Ngày theo giờ Việt Nam, dạng YYYY-MM-DD
const vnDate = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });

const payload = await getPayload({ config });
const { docs } = await payload.find({
  collection: "posts",
  draft: true,
  where: { and: [{ _status: { equals: "draft" } }, { reviewed: { equals: true } }] },
  sort: "updatedAt",
  limit: 500,
  depth: 0,
});

const unfinished = docs.filter((d) => JSON.stringify(d.content ?? "").includes("CẦN BỔ SUNG"));
for (const d of unfinished) console.warn(`! Bỏ qua (còn [CẦN BỔ SUNG]): ${d.title}`);
const ready = docs.filter((d) => !unfinished.includes(d));
const taken = new Set(ready.filter((d) => d.publishOn).map((d) => vnDate(new Date(d.publishOn!))));
const queue = ready.filter((d) => !d.publishOn);

// Các ngày đăng trống từ ngày mai tới hết khoảng chọn
const slots: { date: string; weekday: number }[] = [];
const [y, m, d0] = vnDate(new Date()).split("-").map(Number);
for (let i = 1; i <= days; i++) {
  const day = new Date(Date.UTC(y, m - 1, d0 + i, 12));
  const date = day.toISOString().slice(0, 10);
  if (allowed.has(day.getUTCDay()) && !taken.has(date)) slots.push({ date, weekday: day.getUTCDay() });
}

let scheduled = 0;
for (const [i, doc] of queue.slice(0, slots.length).entries()) {
  const { date, weekday } = slots[i];
  if (dryRun) {
    console.log(`(thử) ${WD[weekday]} ${date}: ${doc.title}`);
    continue;
  }
  try {
    // 00:00 giờ Việt Nam của ngày đó, để lượt đăng buổi sáng thấy bài đã tới hạn
    await payload.update({ collection: "posts", id: doc.id, data: { publishOn: new Date(`${date}T00:00:00+07:00`).toISOString() }, draft: true });
    scheduled++;
    console.log(`✓ ${WD[weekday]} ${date}: ${doc.title}`);
  } catch (e) {
    console.error(`✗ ${doc.title}: ${e instanceof Error ? e.message : e}`);
  }
}

const leftover = queue.length - Math.min(queue.length, slots.length);
const emptySlots = Math.max(0, slots.length - queue.length);
if (leftover) console.log(`! Còn ${leftover} bài đã duyệt chưa có lịch: hết chỗ trong ${days} ngày. Tăng --ngay hoặc --moi-tuan.`);
if (emptySlots) console.log(`! Còn ${emptySlots} ngày đăng trống vì chưa đủ bài đã duyệt trong ${days} ngày tới.`);
// Dòng này để scripts/seo-schedule.mjs đọc, đừng đổi chữ
console.log(`SO_BAI_DA_LEN_LICH=${scheduled}`);
process.exit(0);
