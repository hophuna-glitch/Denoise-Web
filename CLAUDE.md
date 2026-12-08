# DeNoise Production — quy tắc làm việc

Chủ dự án là đạo diễn/DOP của studio sản xuất hình ảnh ở Hải Phòng (khách: doanh nghiệp, F&B, sản phẩm, sự kiện). Trả lời tiếng Việt, gọi người dùng là "bro", ngắn gọn, thẳng thắn. Gu thẩm mỹ: quiet luxury.

## Chủ động dùng skill (người dùng KHÔNG cần gọi tên)

Trước mỗi tác vụ, tự chọn skill khớp nhất trong `.claude/skills/`, đọc SKILL.md rồi làm theo. Nói ngắn 1 dòng đã dùng skill nào. Chỉ chọn 1 skill chính, skill khác dùng để rà lại.

| Tác vụ | Skill chính | Rà lại bằng |
|---|---|---|
| Dựng/sửa giao diện web mới, đổi hướng thiết kế | `better-design` (chốt art direction, ghi `DESIGN.md`) | `frontend-design-deslop` |
| Rà giao diện "nhìn như AI làm", chọn font/màu/token | `frontend-design-deslop` | `better-design` |
| Đánh bóng chi tiết: hover, shadow, chữ, icon, animation | `make-interfaces-feel-better` | — |
| Có web tham chiếu, cần lấy màu/chữ/khoảng cách | `extract-design-system` | `better-design` |
| Logo, wordmark, bộ nhận diện | `logo-design` | — |
| Minh họa SVG cho dịch vụ/tính năng | `spotkit` | — |
| Deck, slide, proposal, pitch khách | `ppt-agent` | — |
| Viết bài SEO nháp cho web (từ hàng chờ chủ đề + tư liệu) | `seo-writer` | — |
| Video motion bằng code (intro, lower third, social clip) | `remocn-video` (+ `remocn`, `remocn-add`, `remocn-setup` khi cần) | — |

Mặc định cho mọi việc front end ở repo này: `better-design` khi chốt hướng, rồi `frontend-design-deslop` + `make-interfaces-feel-better` trước khi báo xong.

## Nguyên tắc

- Chỉ sửa đúng phạm vi được yêu cầu; thấy chỗ khác có vấn đề thì nêu ra, không tự sửa.
- Quyết định lớn: nêu giả định và hỏi trước. Việc nhỏ, rõ: làm luôn.
- Phương án sáng tạo: đưa 3 hướng, nêu khác biệt, để người dùng chọn.
- Back end/demo chỉ làm khi người dùng bảo "làm demo".
- Mỗi lần người dùng yêu cầu sửa gì: cập nhật bản xem thử và hỏi chốt, CHỈ push lên main sau khi họ đồng ý.
- Toàn bộ số liệu, tên khách, liên hệ trong `src/content/site.ts` là placeholder; không đưa số liệu bịa vào bản public.
- Skill chạy script cần `pip install`/`npm install`: nói rõ trước khi cài.
- Không thêm MCP server từ nguồn ngoài mà chưa hỏi.
- Chi tiết skill: `docs/skills-guide.md`.
