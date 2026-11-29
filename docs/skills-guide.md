# Hướng dẫn dùng skill (DeNoise)

Skill nằm ở `.claude/skills/`. Claude **tự kích hoạt** khi yêu cầu khớp mô tả, hoặc gọi tay bằng `/tên-skill`.
Nguồn gốc từng skill ghi ở cuối file. Đã đọc và quét trước khi cài; không cài MCP server nào.

## Dùng cho website DeNoise

| Việc cần làm | Skill | Cách gọi mẫu |
|---|---|---|
| Chống giao diện "AI mặc định", chọn hướng thẩm mỹ, token màu/chữ | `frontend-design-deslop` | "Dùng frontend-design-deslop rà trang chủ, bỏ chỗ nào nhìn quá template" |
| Chốt art direction theo sản phẩm, kiểm tra layout, tương tác, lưu `DESIGN.md` | `better-design` | "Dùng better-design chốt art direction quiet luxury cho DeNoise, ghi vào DESIGN.md" |
| Làm mượt hover, shadow, chữ, icon, animation vào/ra | `make-interfaces-feel-better` | `/make-interfaces-feel-better review` (nhanh), hoặc "review full" |
| Lấy màu/chữ/khoảng cách từ 1 web mẫu công khai | `extract-design-system` | "Trích design system từ https://… làm tham chiếu" |
| Ý tưởng logo dạng SVG, xuất bản, board trình khách | `logo-design` | "Làm 3 hướng logo cho DeNoise, wordmark tối giản" |
| Hình minh họa SVG trừu tượng cho tính năng/dịch vụ | `spotkit` | "Dùng spotkit làm bộ icon minh họa cho 4 mảng dịch vụ" |

## Dùng cho việc khác của studio

| Việc cần làm | Skill | Cách gọi mẫu |
|---|---|---|
| Làm deck/slide HTML → PPTX (pitch khách, proposal) | `ppt-agent` | "Làm deck 10 trang giới thiệu dịch vụ F&B của DeNoise" |
| Video lập trình bằng Remotion: storyboard → dựng | `remocn-video` | "Dùng remocn-video làm video 15s giới thiệu studio" |
| Thêm 1 hiệu ứng/transition lẻ | `remocn-add` | "remocn-add: thêm transition cho cảnh 2" |
| Chuẩn bị project Remotion | `remocn-setup` | chạy 1 lần trước khi dùng remocn |
| Video "what's new" từ git | `remocn-changelog` | ít dùng với studio |
| Chọn component Remocn | `remocn` | tự kích hoạt cùng `remocn-video` |

## Lưu ý

- **Chạy được ở đâu:** Skill chỉ là chỉ dẫn, mọi việc vẫn chạy trong session. Các script Python (logo, ppt, spotkit) cần `pip install` thêm; `ppt-agent` tự `npm install` khi render. Skill logo và ppt cần có thư viện render SVG/PNG.
- **Remotion:** Remocn là bộ component cho Remotion; cần có project Remotion (Node) trước. Không phải công cụ dựng video thay Premiere/DaVinci.
- **Thứ tự hợp lý cho web:** `extract-design-system` (nếu có web tham chiếu) → `better-design` (chốt hướng) → dựng → `frontend-design-deslop` (rà slop) → `make-interfaces-feel-better` (đánh bóng).
- Không dùng chung 2 skill thiết kế cùng lúc cho 1 yêu cầu; chọn 1 skill chính, skill còn lại để rà lại.

## Nguồn

- better-design — https://github.com/Moddingflow/better-design
- frontend-design-deslop — https://github.com/samber/cc-skills
- extract-design-system — https://github.com/arvindrk/extract-design-system
- logo-design — https://github.com/kaankiziltug/logo-design-skill
- make-interfaces-feel-better — https://github.com/jakubkrehel/make-interfaces-feel-better
- ppt-agent — https://github.com/Akxan/ppt-agent-skill
- spotkit — https://github.com/Devesh-Shirsath/spotkit
- remocn (+add, setup, video, changelog, 2 agent) — https://github.com/Remocn/remocn (đã bỏ `.mcp.json` trỏ tới remocn.dev)
- Chưa cài: Awesome Motion Design Agent Skills (thiếu link đầy đủ)
