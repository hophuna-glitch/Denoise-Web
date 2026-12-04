# Hướng dẫn trang quản trị (admin) DeNoise

Admin dùng Payload CMS, chạy chung với web. Địa chỉ: `<tên miền>/admin`.

## Lần đầu

1. Mở `/admin`. Lần đầu sẽ hiện form **tạo tài khoản**: nhập email, mật khẩu, tên.
2. Tài khoản đầu tiên là quản trị. Thêm người khác ở **Hệ thống > Tài khoản quản trị**.

## Sửa gì ở đâu

| Muốn sửa | Vào |
|---|---|
| Tiêu đề hero, câu giới thiệu, nút | **Nội dung trang chủ > Hero** |
| Thẻ "Mới nhất" và 3 ảnh nhỏ ở hero | **Nội dung trang chủ > Hero** (chọn từ danh sách dự án) |
| 4 thẻ lĩnh vực (chữ, ảnh, thứ tự) | **Nội dung trang chủ > Lĩnh vực** |
| Các bước quy trình, số liệu | **Nội dung trang chủ > Quy trình & số liệu** |
| Điện thoại, email, địa chỉ, Instagram | **Nội dung trang chủ > Liên hệ** |
| Thêm / sửa / xóa dự án | **Dự án** |
| Thứ tự dự án trên lưới | **Dự án**, kéo biểu tượng ⋮⋮ ở đầu dòng |
| Ảnh | Kéo thả ngay trong ô **Ảnh bìa / Ảnh chi tiết** của dự án, hoặc vào **Thư viện ảnh** |
| Bảng giá hiện trên 4 trang dịch vụ | **Nội dung › Bảng giá** (để trống thì trang không hiện bảng giá) |
| Font, màu nhấn, hạt, độ mạnh look | **Thiết kế** |
| Ẩn / hiện, đổi thứ tự các khu | **Thiết kế > Các khu trên trang chủ** |
| Brief khách gửi | **Brief khách gửi** (đổi trạng thái: Mới / Đã liên hệ / Đã báo giá / Xong) |

Sửa xong bấm **Lưu**. Tải lại web là thấy thay đổi.

## Quy ước

- **Ảnh:** upload ảnh gốc (JPG/PNG/WebP). Ảnh gốc được giữ nguyên ở trang chi tiết dự án; thumbnail trên lưới tự áp look chung.
- **Video:** dán link YouTube hoặc Vimeo vào ô *Link video*. Không upload file video.
- **Kiểu khung:** ngang (rộng 2 cột), dọc (cao 2 hàng), vuông. Lưới tự xếp đan nhau.
- **Dự án mẫu:** bật ô *Dự án mẫu* để hiện nhãn "Mẫu". Tắt khi đã có dự án thật.
- **Số liệu:** khi đã điền số thật, xóa trống ô *Ghi chú dưới số liệu*.
- Font, màu, hạt chỉ chọn trong danh sách đã duyệt, để web luôn giữ đúng hệ thiết kế.

## Chạy trên máy (cho người phát triển)

```bash
cp .env.example .env   # điền PAYLOAD_SECRET (chuỗi ngẫu nhiên dài)
npm install
npm run seed           # nạp nội dung đã duyệt (chạy 1 lần)
npm run dev            # web: http://localhost:3000, admin: /admin
```

- Database demo: SQLite (file `denoise.db`). Ảnh upload: thư mục `media/`. Cả hai không đưa lên git.
- Đăng web lên denoiseproduction.vn: admin vẫn chạy trên máy này, web công khai là bản tĩnh trên Cloudflare Pages. Xem `docs/publish-guide.md` (`npm run deploy`, `npm run backup`).
- Form Liên hệ trên web công khai gửi brief về email qua Web3Forms (khoá `NEXT_PUBLIC_WEB3FORMS_KEY` trong `.env`).
