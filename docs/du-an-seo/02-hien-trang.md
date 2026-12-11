# Hiện trạng (đến 11/12/2026)

## Các nhánh git (repo `hophuna-glitch/denoise-web`, công khai)

| Nhánh | Có gì | Tình trạng |
|---|---|---|
| `main` | Web gốc + admin Payload | Đứng yên từ 29/11 |
| `seo-services` | 4 trang dịch vụ, bảng giá sửa trong admin, `/bao-gia`, sitemap, robots, dữ liệu có cấu trúc `ProfessionalService`, xuất web tĩnh + lệnh `npm run deploy` lên Cloudflare Pages | Hơn `main` 8 commit, **chưa gộp**. ASSUMPTION: nhánh của Nam |
| `seo-blog` | Bảng Bài viết (nháp/đăng), trang `/bai-viet`, nhập bài Markdown từ AI, tool viết nháp + đăng + xếp lịch | Hơn `main`, **chưa gộp**; mở từ `main` để không ảnh hưởng nhánh của Nam |
| `video-journey` | Video 30 giây về hành trình làm web (Remotion), nằm riêng thư mục `video/` | Mọc ra từ `seo-services`, chưa gộp |
| `static-cloudflare`, `backend-payload`, `hero-typo-a` | Đã nằm trong nhánh khác | Có thể xóa |

Chưa có pull request nào. Không biết web đã lên tên miền `denoiseproduction.vn` chưa (UNKNOWN: phiên cloud bị chặn truy cập tên miền).

## Tool SEO đã dựng trên `seo-blog`

Xem file 03. Đã chạy thử trên database thử: nhập nháp, chặn bài chưa duyệt, đăng đúng lượt, xếp lịch đăng trước. **Chưa chạy thật** trên máy văn phòng: cần Claude Code đăng nhập gói Pro ở đó, và lệnh deploy chỉ có sau khi gộp `seo-services`.

## Web còn thiếu gì cho SEO (FACT từ code `seo-services`, trừ khi ghi khác)

1. **Chưa có trang riêng cho TVC.** 4 trang dịch vụ: Doanh nghiệp, Sản phẩm + F&B, Sự kiện, Music Video. TVC chỉ là một dòng trong trang Doanh nghiệp; trang Sự kiện cùng mức ưu tiên với các trang khác.
2. **Chỉ có 4 dự án thật** và lệch định vị: 2 sự kiện, 1 MV, 1 doanh nghiệp, **0 TVC**. F&B và Sản phẩm toàn dự án mẫu.
3. **Chưa rõ khách nào cho dùng tên và ảnh** (xem file 04, 05).
4. **Dữ liệu có cấu trúc còn mỏng:** mới có `ProfessionalService` ở trang chủ; `sameAs` chỉ có Instagram; chưa có dữ liệu cho video, chưa có Facebook/YouTube.
5. **Chưa xác nhận** web đã lên tên miền, đã đăng ký Google Search Console, đã có Google Business Profile (UNKNOWN).
6. **Chính sách công khai** (mức cọc, số vòng sửa) chưa chốt (xem file 05).
7. **Mẫu của bot SEO còn lấy sự kiện làm ví dụ** (`seo/chu-de.mau.md`, `seo-drafts/_mau.md`, ví dụ trong skill): lệch định vị, cần sửa nếu chủ dự án đồng ý.

Thông tin liên hệ trong `src/content/site.ts` (SĐT, địa chỉ, email) khớp với bảng báo giá thật trên Drive: FACT, đối chiếu ngày 11/12. Hai nơi đang mâu thuẫn nhau: đầu file `site.ts` ghi dữ liệu thật, `CLAUDE.md` ghi toàn bộ là placeholder. Cần chủ dự án chốt rồi sửa một trong hai.

## Khi gộp `seo-blog` vào `main` sau `seo-services`

- Xung đột duy nhất: 2 dòng `collections` trong `src/payload.config.ts` (thêm `Posts` vào danh sách).
- Thêm `...(await postSitemapEntries())` (từ `src/lib/posts.ts`) vào `src/app/(frontend)/sitemap.ts`.
- Đổi `SITE_URL` trong `src/lib/posts.ts` sang `abs()` của `src/lib/seo.ts`.
- Chỉ push `main` sau khi chủ dự án đồng ý.
