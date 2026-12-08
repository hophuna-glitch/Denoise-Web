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

## Nhịp viết

2–4 bài/tháng, mỗi bài gắn với dự án hoặc câu hỏi thật, tốt hơn 30 bài AI chung chung.
Google hạ thứ hạng nội dung sản xuất hàng loạt không có giá trị riêng; điểm khác biệt của studio là **dự án thật và kinh nghiệm thật**.

## Ghi chú kỹ thuật

- Bảng `posts` (Payload, có bản nháp). Code: `src/collections/Posts.ts`, chuyển Markdown: `src/collections/posts/fromMarkdown.ts`.
- Trang web: `/bai-viet` (danh sách), `/bai-viet/<đường dẫn>` (bài, có dữ liệu có cấu trúc `BlogPosting`, canonical, Open Graph).
- Xuất tĩnh: trang bài có `generateStaticParams`, chạy được với `npm run export` của nhánh `seo-services`.
- Khi gộp với nhánh `seo-services`: thêm `...(await postSitemapEntries())` (từ `src/lib/posts.ts`) vào `src/app/(frontend)/sitemap.ts`, và đổi `SITE_URL` trong `src/lib/posts.ts` sang `abs()` của `src/lib/seo.ts`.
