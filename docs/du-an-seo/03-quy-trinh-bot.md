# Quy trình bot SEO: viết nháp, xếp lịch, đăng

Nguyên tắc: **AI viết nháp, người duyệt, máy đăng theo lịch.** Web không bao giờ đăng bài chưa tích ô "Đã có người đọc duyệt".
Hướng dẫn đầy đủ từng bước, lệnh và lệnh đặt lịch Windows: `docs/seo-guide.md`.

## Vì sao chạy trên máy văn phòng

Web công khai là **bản tĩnh** trên Cloudflare Pages: không có admin, không có database. Database, ảnh và lệnh deploy nằm trên một máy, nên đăng bài = đổi trạng thái trong admin của máy đó rồi deploy lại. Máy văn phòng cũ bật 24/7 làm việc này.

## Dòng chạy

```
Hồ sơ dự án sạch (file 04)
  → Thứ 2: node scripts/seo-write.mjs      Claude Code (gói Pro) viết 1 bài NHÁP vào admin
  → Người duyệt: đọc, gắn ảnh thật, tích "Đã có người đọc duyệt"
  → Ngày 1 hàng tháng: node scripts/seo-schedule.mjs --ngay 30      xếp lịch đăng trước cho bài đã duyệt
  → Thứ 3 + thứ 6, 6:00: node scripts/seo-publish.mjs              đăng bài tới hạn rồi npm run deploy
```

## Yêu cầu của chủ dự án về việc đăng (11/12/2026)

- Bot **đăng bài hộ theo định kỳ**, **không ưu tiên chủ đề**: trong khoảng thời gian đó có bài nào đã duyệt thì đăng bài đó.
- **Lên lịch trước một tuần hoặc một tháng** (`--ngay 7` hoặc `--ngay 30`).
- Cách đã làm: bài duyệt trước có lịch sớm trước; hết bài thì ngày đó để trống, không đăng thay; lệnh xếp lịch báo còn bao nhiêu ngày trống để biết cần viết thêm. Chạy lại nhiều lần an toàn, không xếp trùng, không đổi ngày người đặt tay.
- **Giữ bước duyệt** vì người duyệt chưa được phân công, nên nếu không ai tích duyệt thì bot không đăng gì. Muốn bỏ bước duyệt phải chủ dự án quyết; không khuyên (sai giá, sai chính sách, bịa tên khách mất uy tín hơn SEO mang lại).

## Quyền của AI khi viết (khóa trong `scripts/seo-write.mjs`)

Chỉ đọc file, ghi trong `seo-drafts/` và `seo/chu-de.md`, chạy hai lệnh (`seo-context.ts`, `post-draft.ts`). Không đăng, không deploy, không sửa code.

## Máy và công cụ

- Máy văn phòng (chủ dự án nói): CPU i5 (nói "i5 1400"), RAM 16GB, card GTX 1650 4GB. **Đủ** cho Node, build web tĩnh và Claude Code. GPU không dùng tới vì AI chạy trên đám mây, không chạy mô hình tại máy. ASSUMPTION: Windows (chưa xác nhận).
- **Gói AI để viết nháp: dùng Claude Pro** (ASSUMPTION): tool đã dựng quanh Claude Code. Không cần mua thêm ChatGPT Plus hay Google AI Pro cho việc này.
- Điều khoản Anthropic (FACT, đọc ngày 8/12): dùng gói đăng ký cho việc cá nhân, bản nháp có người duyệt thì được; **không** được dùng gói đăng ký làm hậu trường cho sản phẩm phục vụ người khác (khi đó phải dùng API). Vì vậy bot trả lời khách (Zalo) phải dùng API, còn bot viết nháp thì được.
- Chưa kiểm chứng trên máy văn phòng: `claude -p` chạy tự động với đăng nhập gói Pro (UNKNOWN). Lượt viết dùng chung hạn mức với chat.

## Chi phí dự tính (ESTIMATE, chưa có báo giá nào được tra)

- Thêm vào gói đang trả: **gần như 0**. Claude Pro đã có; Cloudflare Pages gói miễn phí (giới hạn 20.000 file, 25 MB mỗi file: FACT từ `docs/publish-guide.md`); điện máy văn phòng không đáng kể.
- Chi phí cố định duy nhất: gia hạn tên miền `.vn` hằng năm. Giá: UNKNOWN, chưa tra.
- Nếu sau này chuyển sang API (ví dụ bot Zalo): Haiku 5.5 khoảng $0,10 / $0,50 mỗi triệu token vào/ra (bảng giá Anthropic đã đọc 11/2026); DeepSeek khoảng $0,14 / $0,28 (nguồn bên thứ ba, chưa xác minh, và dữ liệu lưu ở Trung Quốc nên cần cân nhắc khi gửi thông tin khách).

## Bot Zalo (ngoài phạm vi SEO)

Chưa làm. SEO chỉ lo người và AI tìm ra DeNoise; bot Zalo lo việc sau đó. Việc nên làm trước: **nút Zalo OA trên web** để khách từ SEO nhắn thẳng cho Khánh. Bot chỉ làm khi có số liệu tin nhắn thật.
