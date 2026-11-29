import type { GlobalConfig } from "payload";
import { anyone, loggedIn } from "../collections/access";
import { sectorOptions } from "../collections/options";

// Toàn bộ chữ trên trang chủ. Giá trị mặc định = nội dung đã duyệt.
export const SiteContent: GlobalConfig = {
  slug: "site-content",
  label: "Nội dung trang chủ",
  admin: { group: "Nội dung" },
  access: { read: anyone, update: loggedIn },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Hero",
          fields: [
            {
              type: "row",
              fields: [
                { name: "headline1", type: "text", label: "Tiêu đề, dòng 1", defaultValue: "We do what", admin: { width: "34%" } },
                { name: "headline2a", type: "text", label: "Dòng 2, trước dấu chấm", defaultValue: "we do", admin: { width: "33%" } },
                { name: "headline2b", type: "text", label: "Dòng 2, sau dấu chấm", defaultValue: "best.", admin: { width: "33%" } },
              ],
            },
            { name: "intro", type: "textarea", label: "Câu giới thiệu", defaultValue: "Studio hình ảnh tại Hải Phòng: doanh nghiệp, F&B, sản phẩm, sự kiện." },
            {
              type: "row",
              fields: [
                { name: "ctaPrimary", type: "text", label: "Nút chính", defaultValue: "Bắt đầu dự án", admin: { width: "50%" } },
                { name: "ctaSecondary", type: "text", label: "Nút phụ", defaultValue: "Xem dự án", admin: { width: "50%" } },
              ],
            },
            { name: "latest", type: "relationship", relationTo: "projects", label: "Thẻ \"Mới nhất\"", admin: { description: "Dự án hiện trong thẻ kính ở hero." } },
            { name: "heroThumbs", type: "relationship", relationTo: "projects", hasMany: true, maxRows: 3, label: "3 ảnh nhỏ ở hero" },
          ],
        },
        {
          label: "Lĩnh vực",
          fields: [
            {
              type: "row",
              fields: [
                { name: "servicesH1", type: "text", label: "Tiêu đề, dòng 1", defaultValue: "Bốn mảng,", admin: { width: "50%" } },
                { name: "servicesH2", type: "text", label: "Tiêu đề, dòng 2 (sau mũi tên)", defaultValue: "một tiêu chuẩn", admin: { width: "50%" } },
              ],
            },
            { name: "servicesLead", type: "text", label: "Mô tả (chữ sáng)", defaultValue: "Từ nhà máy đến bàn ăn, từ sản phẩm đến sân khấu," },
            { name: "servicesLeadMuted", type: "text", label: "Mô tả (chữ mờ)", defaultValue: "chúng tôi làm hình ảnh để bán được hàng, không chỉ để đẹp." },
            {
              name: "cards",
              type: "array",
              label: "4 thẻ lĩnh vực",
              labels: { singular: "Thẻ", plural: "Thẻ" },
              minRows: 1,
              maxRows: 4,
              admin: { description: "Kéo để đổi thứ tự. Trên desktop các thẻ xếp so le theo thứ tự này." },
              defaultValue: [
                { sector: "corporate", title: "Doanh nghiệp", en: "Corporate", kicker: "Brand film · Profile", lead: "Phim giới thiệu, chân dung lãnh đạo, hình ảnh nhà máy và đội ngũ." },
                { sector: "fnb", title: "F&B", en: "Food & Beverage", kicker: "Menu · Social content", lead: "Food styling, ảnh menu, video ngắn cho nhà hàng, cafe, chuỗi đồ uống." },
                { sector: "product", title: "Sản phẩm", en: "Product", kicker: "Packshot · E-commerce", lead: "Packshot, key visual, ảnh lifestyle cho sàn thương mại điện tử và quảng cáo." },
                { sector: "event", title: "Sự kiện", en: "Events", kicker: "Recap · Livestream", lead: "Ghi hình, chụp ảnh, recap film trong ngày cho hội nghị, roadshow, ra mắt." },
              ],
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "sector", type: "select", label: "Lĩnh vực", options: sectorOptions, required: true, admin: { width: "34%" } },
                    { name: "title", type: "text", label: "Tên hiển thị", required: true, admin: { width: "33%" } },
                    { name: "en", type: "text", label: "Tên tiếng Anh", admin: { width: "33%" } },
                  ],
                },
                { name: "kicker", type: "text", label: "Nhãn trên thẻ" },
                { name: "lead", type: "textarea", label: "Mô tả trong thẻ" },
                { name: "image", type: "upload", relationTo: "media", label: "Ảnh thẻ" },
              ],
            },
          ],
        },
        {
          label: "Quy trình & số liệu",
          fields: [
            {
              name: "steps",
              type: "array",
              label: "Các bước",
              labels: { singular: "Bước", plural: "Bước" },
              maxRows: 6,
              defaultValue: [
                { title: "Khảo sát", text: "Đến hiện trường, đo ánh sáng và âm thanh, nghe mục tiêu truyền thông của khách." },
                { title: "Phương án", text: "Kịch bản, shotlist và phương án dự phòng cho từng tình huống có thể phát sinh." },
                { title: "Sản xuất", text: "Đạo diễn, DOP, ánh sáng, thu âm sạch tại set. Một đầu mối cho cả ekip." },
                { title: "Hậu kỳ", text: "Dựng, chỉnh màu, retouch, xuất đúng định dạng cho từng kênh." },
              ],
              fields: [
                { name: "title", type: "text", label: "Tên bước", required: true },
                { name: "text", type: "textarea", label: "Mô tả" },
              ],
            },
            {
              name: "stats",
              type: "array",
              label: "Số liệu",
              labels: { singular: "Số liệu", plural: "Số liệu" },
              maxRows: 4,
              defaultValue: [
                { value: "00+", label: "Dự án đã giao" },
                { value: "00+", label: "Thương hiệu đồng hành" },
                { value: "4", label: "Mảng chuyên sâu" },
              ],
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "value", type: "text", label: "Con số", required: true, admin: { width: "30%" } },
                    { name: "label", type: "text", label: "Nhãn", required: true, admin: { width: "70%" } },
                  ],
                },
              ],
            },
            { name: "statsNote", type: "text", label: "Ghi chú dưới số liệu", defaultValue: "Số liệu mẫu: studio cập nhật số thật", admin: { description: "Xóa trống khi đã điền số thật." } },
          ],
        },
        {
          label: "Liên hệ",
          fields: [
            {
              type: "row",
              fields: [
                { name: "contactH1", type: "text", label: "Tiêu đề, dòng 1", defaultValue: "Có brief?", admin: { width: "50%" } },
                { name: "contactH2", type: "text", label: "Tiêu đề, dòng 2", defaultValue: "Nói chuyện.", admin: { width: "50%" } },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "phone", type: "text", label: "Số điện thoại", defaultValue: "033 301 7271", admin: { width: "50%" } },
                { name: "email", type: "email", label: "Email", defaultValue: "denoiseproductionhouse@gmail.com", admin: { width: "50%" } },
              ],
            },
            { name: "address", type: "text", label: "Địa chỉ", defaultValue: "Số 1 Lô 8A Lê Hồng Phong, Đằng Giang, Ngô Quyền, Hải Phòng" },
            {
              type: "row",
              fields: [
                { name: "instagram", type: "text", label: "Instagram (không có @)", defaultValue: "denoise.production", admin: { width: "50%" } },
                { name: "city", type: "text", label: "Thành phố (hiện ở thanh menu)", defaultValue: "Hải Phòng", admin: { width: "50%" } },
              ],
            },
          ],
        },
      ],
    },
  ],
};
