# Đầu vào sạch: hồ sơ dự án

Bot chỉ được đọc **hồ sơ dự án sạch**, không đọc thẳng Drive hay file dữ liệu khách. Ảnh và thông tin hiện rải rác, nên bước đầu là gom về một trang cho mỗi dự án.

## Nguồn hiện có (FACT, chủ dự án nói 11/12/2026)

- Ảnh và nội dung dự án: Drive của team. Gần như **mọi dự án đều có ảnh và nội dung**.
- Thông tin khách: file **Siêu tổng hợp DATA khách hàng** của Khánh trên Drive. Chỉ có mức nông: khách là ai, công ty nào, bao nhiêu tiền. Chưa có mức sâu (khách làm gì, muốn gì).
- Thư mục dữ liệu Denoise ở **ổ E** (máy của chủ dự án): chưa đọc được từ phiên cloud, cần mở thư mục qua Remote Control hoặc chép vào Drive.
- Notion XQuang Knowledge: quy trình và chính sách nội bộ.

## Mẫu hồ sơ (mỗi dự án một trang)

| Trường | Lấy ở đâu |
|---|---|
| Tên + loại dự án (TVC / MV / doanh nghiệp / khác) | Siêu tổng hợp DATA của Khánh |
| Khách được nêu tên? (có / ẩn danh / không) + ngày xác nhận | Khánh hỏi khách |
| Ảnh, video dùng được | Thư mục Drive; chỉ ảnh khách cho phép |
| Câu chuyện 5 dòng: brief, cách làm, điểm khó | Người làm job viết, XQuang duyệt |
| Kết quả có thật (số khách xác nhận) | Không có thì để trống, bot không được tự thêm |
| Link video | YouTube/Vimeo của studio |

## Tường lửa (bắt buộc)

Không bao giờ đưa vào hồ sơ này, và bot không được đọc: doanh thu, lợi nhuận, lương, công nợ, báo giá riêng cho từng khách, hợp đồng, số điện thoại và email cá nhân của khách. File Siêu tổng hợp có các cột tiền, nên bot **không** được trỏ thẳng vào file đó.

## Việc cần làm để có đầu vào sạch

1. Khánh/XQuang chốt danh sách dự án đúng định vị (TVC, MV, doanh nghiệp) trong Siêu tổng hợp.
2. Khánh hỏi từng khách: có cho nêu tên và dùng ảnh không (chưa có cột này trong file).
3. Người làm job điền hồ sơ theo mẫu; ảnh lấy từ thư mục Drive.
4. Xác nhận trạng thái các dự án đang bị ghi lệch giữa hai file (chi tiết ở `rieng-tu/`).
