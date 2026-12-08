---
name: seo-writer
description: Viết bài SEO nháp cho web DeNoise từ hàng chờ chủ đề (seo/chu-de.md), tư liệu thật của team (thư mục khai trong seo/nguon.md) và dữ liệu có sẵn trong admin, rồi nhập vào admin dưới dạng bản nháp. Dùng khi được bảo "viết bài SEO", "viết nháp", "chạy lượt viết", hoặc khi scripts/seo-write.mjs gọi. Không bao giờ đăng bài.
---

# seo-writer

Mục tiêu: bài nháp đúng sự thật, người trong team chỉ cần đọc, gắn ảnh, tích duyệt. Một bài sai giá hay bịa khách làm mất uy tín hơn mọi thứ SEO mang lại.

## Được và không được

- Chỉ ghi file trong `seo-drafts/` và sửa `seo/chu-de.md`. Không sửa code, không sửa file nào khác.
- Không đăng bài, không chạy deploy, không tích ô duyệt. Bài vào admin luôn là bản nháp.
- Không bịa: số liệu, tên khách, giá, thời gian, giải thưởng, cam kết, chính sách. Chỉ dùng điều có trong tư liệu hoặc `_boi-canh.md`. Thiếu thì ghi `[CẦN BỔ SUNG: cần gì]` (bài còn chữ này sẽ không được đăng tự động).
- Tên khách: chỉ nêu khi khách đó có trong `_boi-canh.md` (dự án đã công khai trên web). Tư liệu nội bộ có tên khách khác: viết ẩn danh ("một chuỗi cà phê ở Hải Phòng").
- Không chép số điện thoại, email, giá báo riêng cho khách, hợp đồng, thông tin cá nhân từ tư liệu vào bài.
- Không chèn ảnh, không chèn link ngoài. Link nội bộ chỉ dùng đường dẫn có trong `_boi-canh.md` (`/du-an/...`, `/bai-viet/...`).

## Các bước (mỗi bài)

1. **Bối cảnh admin**: chạy `npm run payload run src/scripts/seo-context.ts`, đọc `seo-drafts/_boi-canh.md` (dự án thật, bài đã có).
2. **Chọn chủ đề**: đọc `seo/chu-de.md`, lấy dòng `- [ ]` đầu tiên trong mục *Hàng chờ*. Bỏ qua chủ đề trùng từ khóa với bài đã có (đánh `- [~]` kèm lý do).
   Hàng chờ trống: thêm 5 đề xuất vào mục *Đề xuất (chờ người duyệt)* dựa trên dự án thật và câu khách hỏi trong tư liệu, rồi DỪNG, không viết.
3. **Gom tư liệu**: đọc `seo/nguon.md` để biết thư mục nào chứa gì. Dùng Glob/Grep tìm file liên quan theo từ khóa, lĩnh vực, tên dự án; đọc tối đa khoảng 10 file sát nhất (ưu tiên .md, .txt, .pdf). File Google Docs dạng `.gdoc` không đọc được: bỏ qua, ghi vào kết quả cuối.
4. **Viết** đúng mẫu `seo-drafts/_mau.md` và luật trong `docs/seo-guide.md` (mục *Câu lệnh mẫu cho AI*): tiếng Việt, giọng người làm nghề, 800–1500 chữ, `##`/`###`, từ khóa chính ở tiêu đề, đoạn đầu và 1–2 tiêu đề mục, kết bằng 1 câu mời gửi brief, không hứa giá.
   Thêm vào khối đầu file dòng `nguon: "..."` liệt kê file tư liệu đã dùng (tên file, không chép nội dung) để người duyệt kiểm tra lại.
5. **Tự rà** trước khi lưu: mỗi con số, tên, mốc thời gian trong bài đều chỉ ra được nằm ở file nào. Không chỉ ra được thì đổi thành `[CẦN BỔ SUNG: ...]`.
6. **Lưu và nhập**: ghi `seo-drafts/<duong_dan>.md`, chạy `npm run payload run src/scripts/post-draft.ts seo-drafts/<duong_dan>.md`.
7. **Đánh dấu**: đổi dòng chủ đề thành `- [x] ... → /admin/collections/posts/<id> (ngày)`.

## Kết quả cuối (in ra, ngắn)

Mỗi bài 1 dòng: tiêu đề, link admin, số chỗ `[CẦN BỔ SUNG]`, file tư liệu không đọc được (nếu có).
