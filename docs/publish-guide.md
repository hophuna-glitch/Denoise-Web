# Đăng web lên denoiseproduction.vn (Cloudflare Pages)

Cách vận hành: **admin chạy trên máy bạn**, web công khai là **bản tĩnh** đăng lên Cloudflare Pages (miễn phí, có CDN).
Sửa nội dung trong admin → chạy `npm run deploy` → web trên tên miền cập nhật.

## Chuẩn bị (một lần)

1. Cài Node.js 22 LTS và Git, tải code, `npm install`, tạo `.env`, `npm run seed` (xem `docs/admin-guide.md`, mục *Chạy trên máy*).
2. **Khoá form Liên hệ (Web3Forms):** vào web3forms.com, nhập email muốn nhận brief, mở thư và copy *Access Key*.
   Dán vào `.env`: `NEXT_PUBLIC_WEB3FORMS_KEY=<khoá>`. Chưa có khoá thì form vẫn chạy: mở ứng dụng email của khách với brief soạn sẵn.
3. **Đăng nhập Cloudflare cho máy này:**
   ```bash
   npx wrangler login
   ```
   Trình duyệt mở ra, bấm *Allow*.

## Sau khi cập nhật code (lần đầu có Bảng giá)

Sau khi `git pull`, chạy `npm run dev` một lần và mở `/admin` để database tự thêm mục **Bảng giá**. Rồi vào **Nội dung › Bảng giá** nhập giá cho từng trang dịch vụ.
Chưa nhập giá thì trang dịch vụ không hiện bảng giá (web không bao giờ hiện giá mẫu).

## Đăng web

```bash
npm run deploy
```

Lệnh này xuất web tĩnh vào thư mục `out/` rồi đăng lên dự án Cloudflare Pages tên `denoise-production`
(đổi tên bằng `CF_PAGES_PROJECT` trong `.env`). Lần đầu nếu được hỏi tạo dự án / production branch: chọn tạo mới, branch `main`.
Xong sẽ có địa chỉ dạng `https://denoise-production.pages.dev`.

Chỉ muốn xuất để xem thử, không đăng: `npm run export`.

## Gắn tên miền (một lần, khi Cloudflare báo tên miền *Active*)

1. dash.cloudflare.com → **Workers & Pages** → dự án `denoise-production` → **Custom domains** → **Set up a custom domain**.
2. Nhập `denoiseproduction.vn` → *Activate domain*. Cloudflare tự tạo bản ghi DNS và chứng chỉ HTTPS.
3. Làm lại với `www.denoiseproduction.vn`.

## Thói quen hằng tuần

- **Sao lưu:** `npm run backup` → file `.tgz` trong thư mục `backups/` → cất lên Google Drive.
  Database (`denoise.db`) và ảnh (`media/`) chỉ nằm trên máy này: mất máy là mất dữ liệu nếu không sao lưu.
- Ảnh up lên admin nên dưới 25 MB/ảnh (giới hạn của Cloudflare Pages), cạnh dài 2400–3000 px. Video dùng link YouTube/Vimeo.

## Khác với khi chạy `npm run dev`

- Brief khách gửi về **email** (Web3Forms), không vào bảng *Brief khách gửi* trong admin.
- Sửa admin xong phải `npm run deploy` thì web trên tên miền mới đổi.

## SEO sau khi có tên miền

- Địa chỉ gốc dùng cho sitemap và dữ liệu có cấu trúc là `https://denoiseproduction.vn` (đổi bằng `NEXT_PUBLIC_SITE_URL` trong `.env` nếu đổi tên miền).
- Sau khi web lên: vào **search.google.com/search-console**, thêm `denoiseproduction.vn`, gửi `https://denoiseproduction.vn/sitemap.xml`.
- Dự án có bật ô *Dự án mẫu* tự được đặt "không lập chỉ mục" và không nằm trong sitemap. Tắt ô này khi dự án đã là thật.
