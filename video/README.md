# Video: Hành trình làm web DeNoise

Video dọc 30 giây (1080×1920, 60 fps) kể quá trình làm web denoiseproduction.vn: mỗi nhịp đi từ bản vẽ kỹ thuật sang đúng chi tiết đó trên web thật.
Dựng bằng Remotion và các component remocn (bản copy nằm trong `src/components/remocn`, sửa được).

| Nhịp | Thời gian | Nội dung |
|---|---|---|
| 1 Mở đầu | 0–4s | Giấy kẻ ô, khung điện thoại tự vẽ → hero thật hiện trong khung |
| 2 Ý tưởng | 4–9s | Vòng hạt có chú thích → soi cận hạt trên hero thật (`up-close`) |
| 3 Màu | 9–14s | Bảng 5 màu, dừng ở Steel (`index-list`) → hút màu trên hero thật |
| 4 Chữ | 14–21s | Thước kéo chữ thẳng hàng (`ruler-align`) → khoanh số (01)–(05) trên hero thật |
| 5 Bố cục | 21–26s | Khung dây 5 khối → vạch quét sang trang thật, trang cuộn |
| 6 Kết | 26–30s | Dựng logo lưới chấm → web thật trong trình duyệt, "We do what we do best." |

## Xem và xuất video (trên máy bạn)

```bash
cd video
npm install
npm run dev
```

Trình duyệt mở Remotion Studio, chọn `denoise-web-journey` để xem.

Xuất file mp4:

```bash
npx remotion render denoise-web-journey out/denoise-web-journey.mp4
```

## Sửa nội dung

- Chữ và thời gian từng cảnh: `src/videos/denoise-web-journey/scenes.tsx`.
- Thứ tự cảnh, độ dài, chuyển cảnh: `src/videos/denoise-web-journey/index.tsx` (đơn vị khung 60 fps).
- Màu, font, lưới, hạt: `src/videos/denoise-web-journey/parts.tsx`.
- Ảnh chụp web thật: `public/shots/`. Font: `public/fonts/` (lấy từ web, không cần mạng khi render).

## Ghi chú

- Chưa có giọng nói và nhạc. Có file thu âm thì đặt vào `public/` và thêm `<Audio>` trong `index.tsx`, rồi canh lại độ dài các cảnh theo giọng.
- Các component remocn đã được sửa nhẹ cho video này (đánh dấu `DeNoise:` trong code): dùng font của web thay Google Fonts, `per-character-rise` nhận font và căn trái, `index-list` hiện ô màu, `up-close` sửa lỗi dính chữ.
- `review.mjs`: render ảnh tĩnh để kiểm tra nhanh, ví dụ `node review.mjs 40 300 900` (số khung 60 fps).
