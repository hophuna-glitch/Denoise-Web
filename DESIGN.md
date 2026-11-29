# DESIGN.md — DeNoise Production

Nguồn giá trị duy nhất cho giao diện. Code lấy token từ đây (`src/app/globals.css`), không tự đặt giá trị lẻ.

## Direction

- **Concept:** "Hạt → Sạch". Tên DeNoise = lọc nhiễu. Hero phủ lớp hạt (grain) dày, tan dần khi cuộn xuống; ảnh sắc nét dần. Hạt là chất liệu thương hiệu (banner Facebook của studio cũng là chữ Denoise bằng hạt).
- **Mượn từ B (cinema editorial):** thumbnail letterbox 2.39:1, tên dự án + credits như phim, ít màu, nhiều khoảng đen.
- **Mượn từ C (ref agency):** chữ in hoa cỡ rất lớn, nút dạng viên thuốc có mũi tên, thẻ kính mờ, dải thumbnail nổi ở hero.
- **Target qualities:** điện ảnh, tiết chế, tự tin. **Anti:** không sao đánh giá, không số liệu giả, không gradient tím-xanh, không màu nhấn cố định.
- **Màu nhấn lấy từ footage**, mỗi lĩnh vực một tông (xem Tones).
- **Job:** hire (thuê studio). Hành động: gửi brief / gọi. Trang kết thúc ở liên hệ.
- **Hero posture:** poster (showreel toàn màn hình). Tiêu đề: "We do what we do best." Ngôn ngữ giao diện: tiếng Việt.

## Colors (roles)

| Role | Token | Value |
|---|---|---|
| Nền | `--bg` | `#060606` |
| Nền nổi | `--surface` | `#0f0f0f` |
| Chữ | `--fg` | `#f1eee8` |
| Chữ phụ | `--muted` | `#8f8b84` (≥4.5:1 trên `--bg`) |
| Đường kẻ | `--line` | `rgba(241,238,232,.12)` |
| Kính | `--glass` | `rgba(18,18,18,.55)` + blur 18px |

### Tones (chỉ cho placeholder ảnh và nhãn lĩnh vực)

`steel` (doanh nghiệp, Union Marina) · `ember` (sự kiện, Mercedes roadshow) · `dusk` (Music/MV) · `amber` (F&B) · `sand` (sản phẩm) · `moss` (street/văn hóa)

## Typography

- Một họ chữ: **Archivo Variable** (trục `wght` + `wdth`), chọn vì độ rộng của wordmark Denoise. Có subset tiếng Việt.
- `display`: wght 700, wdth 118, in hoa, leading 0.92, tracking -0.03em, `clamp(44px, 9.2vw, 148px)`
- `h2`: wght 650, wdth 112, in hoa, leading 0.95, `clamp(34px, 5.4vw, 84px)`
- `h3`: wght 600, wdth 105, `clamp(20px, 2vw, 28px)`
- `body`: wght 400, wdth 100, 17px / 1.55
- `small`: 13px; `label`: mono 11px, in hoa, tracking 0.14em

## Spacing / radii

- Thang: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144 (px). Gutter trang: 12 (mobile) → 20 → 24.
- Section gap dọc: 96 → 144 → 176; khoảng trên tiêu đề ≥ 2× khoảng dưới.
- Radii: `--r-frame` 22 (khung hero, contact), `--r-card` 16 (thumb, thẻ), `--r-pill` 999 (nút, tag).
- Container: `max-width 1440`.

## Components

- **Pill button:** viên thuốc + vòng tròn mũi tên bên phải. Chính = nền `--fg` chữ đen; phụ = nền kính. Cao 48.
- **Thumb letterbox:** `aspect-ratio 2.39/1`, radius `--r-card`. Ảnh dọc/vuông chỉ dùng ở mosaic.
- **Project meta:** mono label (lĩnh vực · năm) + tên + khách.
- **Filter chip:** viên thuốc, trạng thái chọn dùng nền `--fg` (có chữ + nền, không chỉ màu).
- **Nhãn "Mẫu":** chip viền mảnh ở góc ảnh cho mọi nội dung chưa thật.

## Motion

- Tokens: `--dur-press` 90ms, `--dur-ui` 240ms, `--dur-slow` 600ms; `--ease-out: cubic-bezier(.22,1,.36,1)`.
- Mọi điều khiển: nhấn co 0.97 ≤90ms, thả bật lại; hover/focus chuyển 240ms; không `transition: all`.
- Chữ ký: grain hero tan theo cuộn (CSS scroll-driven; fallback tĩnh). Ảnh dự án phóng nhẹ khi hover.
- Không chuyển động khi đứng yên. `prefers-reduced-motion`: bỏ drift/grain-tan, giữ phản hồi nhấn.

## Nội dung và ngôn ngữ

- Tiếng Việt. Thuật ngữ nghề (showreel, brief, DOP) giữ nguyên.
- Dữ liệu thật dùng: tên/điện thoại/email/địa chỉ/Instagram của studio và 4 dự án đăng trên Facebook. Mọi thứ khác là **mẫu**, phải có nhãn.
- Không đưa số liệu "N dự án / N thương hiệu" khi chưa có số thật. Không dùng logo Mercedes-Benz, chỉ ghi chữ "CLB Mercedes-Benz Vietnam".

## Look chung (đã chốt)

Một look thống nhất cho **mọi thumbnail** (lưới dự án, dải thumbnail hero, ảnh dịch vụ). **Ảnh gốc giữ nguyên** ở trang chi tiết dự án, video và ảnh bìa trong file lưu trữ; look chỉ là lớp hiển thị, không ghi đè file.

Công thức (class `.look`, bật bằng `body.look-on`, độ mạnh `--k`, mặc định 1, tối đa 1.5):
- Ảnh: `contrast(1.16) saturate(.66) brightness(.93)`
- Nâng đen (matte): lớp `lighten` dốc từ `#1b2c3a` (trên, lạnh) tới `#2c1f17` (dưới, ấm), độ đậm .95
- Tông màu: lớp `soft-light` dốc từ `#2f78b0` (bóng lạnh) tới `#d98a4e` (sáng ấm), độ đậm .75
- Hạt: dùng chung lớp grain của thương hiệu
- Mức đã duyệt: tăng lần 1 theo phản hồi "chưa rõ look". Chỉnh `--k` nếu cần nhẹ hoặc mạnh hơn.

Giới hạn: look làm đồng bộ độ đen, độ bão hòa và hơi ngả tông; không biến ảnh xanh thành ảnh ấm. Khi có back end, làm bản thumbnail đã chỉnh màu tại lúc upload để đồng nhất tuyệt đối và nhẹ hơn.

## Bố cục trang chủ (đã chốt: đúng như bản demo đầu)

Thứ tự: Hero → Lĩnh vực (4 thẻ so le) → Dự án (mosaic) → Quy trình (khung ô) + hàng số liệu → Liên hệ → chân trang.
- Không có dải khách hàng, chip lọc, danh sách sản phẩm bàn giao dưới thẻ, hay dải Music riêng. Dự án Music nằm trong mosaic.
- Hàng số liệu giữ nguyên vị trí; số hiện là "00+" kèm nhãn "Số liệu mẫu" cho tới khi có số thật.
- Chỉ thêm so với bản đầu: tiếng Việt, tiêu đề "We do what we do best.", dữ liệu thật, look chung, hạt chuyển động, trang chi tiết dự án.

### Mobile (đã chốt)
Giữ cùng ngôn ngữ so le của desktop, không xếp 1 cột thẳng hàng:
- 4 thẻ lĩnh vực: 2 cột, cột phải lệch xuống ~56px (80px từ 640px).
- Lưới dự án: 2 cột; khung ngang chiếm 2 cột, khung dọc chiếm 2 hàng, khung vuông 1 ô; `grid-flow-dense` để đan nhau không để trống.
- Thẻ nhỏ chỉ hiện lĩnh vực / năm; trạng thái, nút mũi tên và nhãn "Mẫu" của thẻ lĩnh vực chỉ hiện từ 640px.

## Màu nhấn (đã chốt: bỏ cam)

Mood thương hiệu là đen trắng. Màu nhấn duy nhất ở hero là **Sage** `rgb(138 154 134)` (biến `--glow`, studio chọn), độ đậm .34, chỉ dùng cho quầng sáng góc hero. Phương án đã so: Champagne `184 165 138`, Dusty mauve `156 128 136`, Oxblood `122 58 61`.
Các màu rực (cam, đỏ, tím, vàng) chỉ còn ở khối màu thay chỗ cho ảnh; ảnh thật sẽ đi qua look chung.

## Hạt (đã chốt theo thông số studio chọn)

- **Hạt nền hero (khay nước):** hạt trắng cỡ 32% (điểm ảnh trắng bám lưới màn hình), số lượng gấp đôi (260 px² mỗi hạt), cố định, nằm trong khung hero như trong khay nước; nghiêng theo chuột (máy tính) hoặc cảm biến nghiêng / kéo tay (điện thoại) thì dồn về góc, không ra ngoài khung; khay đứng yên thì dàn đều. Độ dày 800% (chỉnh 50–800%; máy chậm tự chuyển mô phỏng nửa nhịp, hình vẫn 60 khung/giây). Thành khay mềm: hạt bị đẩy ra trước khi chạm viền và nảy nhẹ khi chạm, không xếp thành đường thẳng dọc viền, tốc độ 400%. Nằm dưới chữ.
- **Chuyển động "mặt nước lặng" (hướng A):** hạt có độ sánh (hoà vận tốc với hạt lân cận, trôi thành mảng), đẩy nhau mềm, trần tốc độ 160 px/s, không lệch ngẫu nhiên ở viền, khay tự lắc chậm khi đứng yên. Đo: hạt đổi hướng 11–20°/0,1s (trước 28–48°); nghiêng hết cỡ thì vũng chiếm ~40% khay.
- **Slogan: chữ trơn, không hiệu ứng.** Đã thử và bỏ cả hiệu ứng tan kiểu After Effects lẫn hạt in tĩnh.

## Hero hướng A (đang chờ duyệt, nhánh hero-typo-a)

- Chữ thường, Inter Tight 500, dàn trên lưới kẻ mảnh, đánh số (01)–(05): "We … do / what … we do / best." — hai cụm "we do" ở hai góc đối nhau thành nhịp, không còn cảm giác lặp. Mobile: 4 hàng so le.
- Tone hero: #101820 · #354B60 · #7394AC · #B8D0DE · #F0F5F7, vùng sáng góc dưới trái (thu nhỏ ở mobile cho đủ tương phản). Các khu khác giữ Archivo và mood cũ.
- Symbol: bán kính 1.6 → 4.6 (trước 2 → 6.8 làm chấm dính nhau và tràn khung, bị cắt phẳng mép phải).
