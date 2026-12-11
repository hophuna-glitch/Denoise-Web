# Đã chốt, còn để ngỏ, việc tiếp theo

## Đã chốt (11/12/2026)

- Mục tiêu và định vị: file 01. Giọng văn: thực dụng + nghệ thuật chuyên môn.
- Không trả API; viết nháp bằng gói Claude Pro trên máy văn phòng. Chưa làm bot Zalo.
- Bot đăng theo lịch, không ưu tiên chủ đề, xếp lịch trước 1 tuần hoặc 1 tháng.
- Giữ bước duyệt của người trước khi đăng.
- Nhánh `seo-blog` tách riêng, không ảnh hưởng nhánh của Nam; chưa gộp, chưa push `main`.

## Còn để ngỏ

| Câu hỏi | Ai trả lời | Gợi ý của AI (chưa chốt) |
|---|---|---|
| **Ai duyệt bài trước khi đăng?** (chủ dự án chưa phân công) | XQuang | Một người cố định, có thể luân phiên theo tháng. Chưa có người thì bot không đăng gì |
| Khách nào cho phép dùng tên và ảnh? | Khánh hỏi khách | Khách chưa xác nhận thì ẩn danh |
| Có công khai mức cọc, số vòng sửa không? Cọc cứng hay có ngoại lệ? | XQuang, Khánh | Chỉ công khai điều đã chốt chắc |
| Trang Sự kiện giữ hay hạ? | XQuang | Giữ nhưng hạ xuống cuối menu, không đẩy SEO |
| Nam đúng là người cầm dự án? Nhánh nào là của Nam? | XQuang | Hiện giả định `seo-services` |
| Web đã lên tên miền chưa? Đã có Search Console, Google Business Profile chưa? | Nam, XQuang | Kiểm tra rồi ghi lại vào file 02 |
| Máy văn phòng chạy Windows hay hệ điều hành khác? | XQuang | Lệnh đặt lịch trong `docs/seo-guide.md` viết cho Windows |

## Việc tiếp theo (theo thứ tự)

1. Chốt người duyệt bài và danh sách dự án có quyền dùng.
2. Gộp `seo-services` vào `main` (khi Nam xong), rồi gộp `seo-blog` (file 02 có các bước).
3. Sửa mẫu và skill `seo-writer` theo định vị TVC, MV, doanh nghiệp (cần XQuang đồng ý).
4. Làm hồ sơ dự án sạch cho 3–5 dự án đầu, thử viết 1 bài rồi xếp lịch.
5. Đăng ký Search Console, Google Business Profile; thêm link Facebook, YouTube vào dữ liệu cấu trúc.
6. Sau 3 tháng: đo bằng Search Console, và hỏi ChatGPT, Gemini "quay TVC ở Hải Phòng" mỗi tháng xem có ra DeNoise không.

## Điều kiện dừng và mốc đánh giá (gợi ý)

- Sau 6 tuần mà vẫn không có người tích duyệt bài nào: bàn lại ai nhận việc, đừng bỏ bước duyệt.
- Sau 3 tháng có ≥ 6 bài đã đăng mà Search Console không lên một lượt hiển thị nào: xem lại chủ đề và từ khóa trước khi viết thêm.
