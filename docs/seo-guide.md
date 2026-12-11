# Viết bài SEO bằng AI cho web DeNoise

Nguyên tắc: **AI viết nháp, người duyệt, người bấm đăng.** Web không bao giờ tự đăng bài do AI viết.
Bài chỉ bấm *Đăng* được khi đã tích ô **Đã có người đọc duyệt** (admin chặn nếu chưa tích).

Dùng được với gói trả phí có sẵn (Claude Pro, ChatGPT Plus, Google AI Pro). Không cần API.

## Quy trình 1 bài

1. **Chọn chủ đề** từ câu khách hỏi thật, hoặc từ một dự án vừa làm xong (case study). Không viết chủ đề chung chung.
2. **Gom tư liệu thật**: brief, ghi chú dự án, ảnh hậu trường, chính sách của team. Dán vào khung chat cùng câu lệnh mẫu bên dưới.
3. **Đưa bài vào admin** bằng một trong ba cách (mục *Ba cách đưa bài vào*).
4. **Đọc duyệt** (mục *Trước khi bấm Đăng*). Gắn ảnh bìa thật, chọn *Dự án liên quan*, tích **Đã có người đọc duyệt**.
5. Bấm **Đăng** → chạy `npm run deploy` (bản web tĩnh) để bài lên tên miền.
   Hoặc để máy văn phòng **tự đăng dần**: chỉ cần tích duyệt, không bấm Đăng (mục *Chạy tự động*).

## Câu lệnh mẫu cho AI

Copy nguyên khối dưới, thay phần trong `[...]`, dán vào ChatGPT / Claude / Gemini kèm tư liệu:

```text
Bạn là người viết nội dung cho DeNoise Production, studio quay phim chụp ảnh ở Hải Phòng
(doanh nghiệp, F&B, sản phẩm, sự kiện, music video). Giọng văn: thẳng, cụ thể, của người làm nghề,
không sáo rỗng, không quảng cáo lố. Tiếng Việt.

Viết 1 bài về: [chủ đề]
Từ khóa chính: [ví dụ: quay phim sự kiện Hải Phòng]
Người đọc: [ví dụ: chủ doanh nghiệp lần đầu thuê quay phim]
Tư liệu thật (chỉ dùng thông tin trong đây, không bịa): [dán tư liệu]

Luật:
- Không bịa số liệu, tên khách, giá, giải thưởng, cam kết. Thiếu thông tin thì ghi [CẦN BỔ SUNG: ...].
- Không chèn ảnh, không chèn link ngoài.
- 800–1500 chữ, chia mục bằng ## và ###, đoạn ngắn, có ví dụ cụ thể từ tư liệu.
- Từ khóa chính xuất hiện tự nhiên ở tiêu đề, đoạn đầu và 1–2 tiêu đề mục.
- Kết bài bằng 1 câu mời gửi brief cho studio, không hứa giá.

Trả về DUY NHẤT một khối markdown đúng mẫu:
---
tieu_de: "..."
duong_dan: viet-khong-dau-ngan-gon
tom_tat: "1–2 câu"
meta_title: "50–60 ký tự, có từ khóa"
meta_description: "140–160 ký tự"
tu_khoa: "..."
linh_vuc: Doanh nghiệp | F&B | Sản phẩm | Sự kiện | Music & Culture
---

# Tiêu đề bài

Thân bài...
```

Mẫu file đầy đủ: [`seo-drafts/_mau.md`](../seo-drafts/_mau.md).

## Ba cách đưa bài vào

| Cách | Hợp với | Làm thế nào |
|---|---|---|
| **Dán trong admin** | Ai cũng làm được | Admin › Bài viết › Tạo mới. Dán câu trả lời của AI vào ô **Dán bài từ AI (Markdown)** → **Lưu bản nháp**. Tiêu đề, đường dẫn, tóm tắt, SEO, lĩnh vực tự điền; nội dung chuyển sang ô Nội dung. |
| **Lệnh nhập file** | Claude Code / Codex chạy trên máy văn phòng, hoặc nhập nhiều bài một lúc | Lưu bài thành file `.md` trong `seo-drafts/`, rồi chạy `npm run payload run src/scripts/post-draft.ts seo-drafts` (nhập cả thư mục) hoặc chỉ tên một file. Bài trùng đường dẫn thì ghi đè bản nháp, bài đang đăng không đổi. |
| **API admin** | Bot tự động sau này | `POST /api/posts?draft=true` với `{"markdown": "..."}`, đăng nhập bằng tài khoản admin. Luôn ra bản nháp. |

Khóa ở phần đầu file nhận cả tiếng Anh: `title`, `slug`, `excerpt`, `metaTitle`, `metaDescription`, `keyword`, `sector`.
Dòng `# Tiêu đề` đầu bài được dùng làm tiêu đề nếu thiếu `tieu_de`, và bị bỏ khỏi thân bài (trang đã in tiêu đề).
AI hay bọc bài trong ```` ```markdown ```` khi trả lời: cứ dán nguyên, admin tự bóc.

## Trước khi bấm Đăng (người duyệt)

- [ ] Không còn `[CẦN BỔ SUNG]` nào.
- [ ] Giá, chính sách (cọc, số lần sửa, bàn giao), tên khách, số liệu: **đúng như team đang áp dụng**. Sai một chỗ là mất uy tín hơn được SEO.
- [ ] Tên khách chỉ nêu khi khách đã đồng ý.
- [ ] Ảnh bìa là ảnh thật của studio, đã điền *Mô tả ảnh* trong Thư viện ảnh.
- [ ] Có ít nhất 1 *Dự án liên quan* (dự án thật, không phải dự án mẫu).
- [ ] Đọc thành tiếng đoạn đầu: nghe như người làm nghề nói, không giống văn quảng cáo.

## Chạy tự động trên máy văn phòng

Máy văn phòng bật 24/7 giữ database, ảnh, và là máy deploy. Hai việc chạy theo lịch:

| Lượt | Lệnh | Làm gì | Gợi ý lịch |
|---|---|---|---|
| **Viết** | `node scripts/seo-write.mjs` | Claude Code lấy chủ đề đầu hàng chờ (`seo/chu-de.md`), gom dữ liệu admin + tư liệu (`seo/nguon.md`), viết 1 bài, nhập vào admin dạng **nháp**. Hàng chờ trống thì chỉ ghi 5 đề xuất chủ đề. | Thứ 2, 9:00 |
| **Đăng** | `node scripts/seo-publish.mjs` | Đăng bài **đã tích duyệt** tới lượt, rồi `npm run deploy`. | Thứ 3 và thứ 6, 6:00 |

Lượt đăng chọn bài thế này:
- Bài đã duyệt có **Hẹn ngày đăng** đã tới: đăng hết.
- Bài đã duyệt để trống ngày: hàng chờ, mỗi lượt 1 bài (đổi bằng `SEO_MAX_PER_RUN` trong `.env`).
- Bài chưa duyệt, hoặc còn chữ `[CẦN BỔ SUNG]`: không bao giờ đăng.
- Admin đang mở (`npm run dev`, cổng 3000): bỏ lượt, vì xuất web tĩnh đụng thư mục của admin. Duyệt xong nhớ tắt cửa sổ admin.

### Xếp lịch đăng trước (một tuần, một tháng)

Bài đã duyệt chưa có ngày thì xếp lịch bằng một lệnh, bot sẽ tự đăng đúng ngày:

```bash
node scripts/seo-schedule.mjs --ngay 7 --thu     # xem thử lịch 1 tuần tới, chưa ghi
node scripts/seo-schedule.mjs --ngay 30          # xếp lịch cho 30 ngày tới
node scripts/seo-schedule.mjs --ngay 30 --moi-tuan 3   # 3 bài mỗi tuần (thứ 2, 4, 6)
```

- `--moi-tuan` 1 đến 5; mặc định 2 là thứ 3 và thứ 6, khớp lượt đăng ở bảng trên.
- Không ưu tiên chủ đề: bài nào duyệt trước có lịch sớm hơn. Ngày hết bài thì để trống, bot không đăng thay.
- Chỉ xếp bài đã duyệt, không còn `[CẦN BỔ SUNG]`. Bài đã có **Hẹn ngày đăng** giữ nguyên ngày; ngày đã có bài thì không xếp trùng. Chạy lại nhiều lần vẫn an toàn.
- Lệnh cuối báo còn bao nhiêu ngày trống vì thiếu bài đã duyệt: đó là tín hiệu để viết thêm.
- Đặt chạy ngày 1 hàng tháng: `schtasks /Create /TN "DeNoise SEO xep lich" /SC MONTHLY /D 1 /ST 08:00 /TR "cmd /c cd /d C:\DeNoise-Web && node scripts\seo-schedule.mjs --ngay 30"`

Xem thử lượt đăng mà không đăng: `node scripts/seo-publish.mjs --thu`. Nhật ký: `seo-drafts/_nhat-ky.log`.

### Cài một lần

1. Máy văn phòng đã chạy được `npm run deploy` (xem `docs/publish-guide.md`).
2. **Google Drive cho máy tính**: đăng nhập tài khoản chứa tư liệu. Khánh chép tư liệu dùng được từ ổ cứng vào một thư mục Drive.
3. **Khai nguồn và chủ đề**: chạy `node scripts/seo-write.mjs` một lần để tạo `seo/nguon.md` và `seo/chu-de.md` từ mẫu, rồi sửa hai file đó.
4. **Claude Code**: cài theo hướng dẫn chính thức tại claude.com/claude-code. Mở PowerShell trong thư mục code, gõ `claude`, chọn đăng nhập bằng **tài khoản Claude Pro** (không dùng API key). Thoát ra.
   Trong claude.ai › Settings › Privacy: tắt cho phép dùng dữ liệu để cải thiện mô hình, vì AI sẽ đọc brief của khách.
5. **Đặt lịch** (Windows, PowerShell, sửa `C:\DeNoise-Web` thành thư mục code):
   ```powershell
   schtasks /Create /TN "DeNoise SEO viet" /SC WEEKLY /D MON /ST 09:00 /TR "cmd /c cd /d C:\DeNoise-Web && node scripts\seo-write.mjs"
   schtasks /Create /TN "DeNoise SEO dang" /SC WEEKLY /D TUE,FRI /ST 06:00 /TR "cmd /c cd /d C:\DeNoise-Web && node scripts\seo-publish.mjs"
   ```
   Chạy thử ngay: `schtasks /Run /TN "DeNoise SEO viet"`.

Lượt viết dùng hạn mức của gói Claude Pro (chung với chat). 1 bài/lượt là nhẹ; hết hạn mức thì lượt đó lỗi, ghi vào nhật ký, tuần sau chạy lại.
Quyền của AI trong lượt viết bị giới hạn: chỉ đọc, ghi trong `seo-drafts/` và `seo/chu-de.md`, chạy hai lệnh nhập bài. Không đăng, không deploy, không sửa code.
Muốn chạy tay: mở `claude` trong thư mục code và gõ "viết 1 bài SEO" (skill `seo-writer`).

## Nhịp viết

2–4 bài/tháng, mỗi bài gắn với dự án hoặc câu hỏi thật, tốt hơn 30 bài AI chung chung.
Google hạ thứ hạng nội dung sản xuất hàng loạt không có giá trị riêng; điểm khác biệt của studio là **dự án thật và kinh nghiệm thật**.

## Ghi chú kỹ thuật

- Lượt tự động: `scripts/seo-write.mjs`, `scripts/seo-publish.mjs`, `scripts/seo-schedule.mjs` (+ `seo-lib.mjs`), `src/scripts/seo-context.ts`, `src/scripts/publish-due.ts`, `src/scripts/seo-schedule.ts`, skill `.claude/skills/seo-writer`.
- Bảng `posts` (Payload, có bản nháp). Code: `src/collections/Posts.ts`, chuyển Markdown: `src/collections/posts/fromMarkdown.ts`.
- Trang web: `/bai-viet` (danh sách), `/bai-viet/<đường dẫn>` (bài, có dữ liệu có cấu trúc `BlogPosting`, canonical, Open Graph).
- Xuất tĩnh: trang bài có `generateStaticParams`, chạy được với `npm run export` của nhánh `seo-services`.
- Khi gộp với nhánh `seo-services`: thêm `...(await postSitemapEntries())` (từ `src/lib/posts.ts`) vào `src/app/(frontend)/sitemap.ts`, và đổi `SITE_URL` trong `src/lib/posts.ts` sang `abs()` của `src/lib/seo.ts`.
