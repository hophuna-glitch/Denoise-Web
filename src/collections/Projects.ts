import type { CollectionConfig } from "payload";
import { anyone, loggedIn } from "./access";
import { sectorOptions, shapeOptions, toneOptions } from "./options";

// Bỏ dấu tiếng Việt để làm đường dẫn: "Hành trình Union Marina" -> "hanh-trinh-union-marina"
export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const Projects: CollectionConfig = {
  slug: "projects",
  labels: { singular: "Dự án", plural: "Dự án" },
  orderable: true, // kéo thả để sắp thứ tự hiển thị trên web
  admin: {
    useAsTitle: "title",
    group: "Nội dung",
    defaultColumns: ["title", "client", "sector", "shape", "sample"],
    description: "Kéo biểu tượng ⋮⋮ ở đầu dòng để đổi thứ tự hiển thị trên web.",
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    { name: "title", type: "text", label: "Tên dự án", required: true },
    {
      name: "slug",
      type: "text",
      label: "Đường dẫn",
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "Để trống: tự tạo từ tên dự án." },
      hooks: {
        beforeValidate: [({ value, data }) => (value ? slugify(value) : data?.title ? slugify(data.title) : value)],
      },
    },
    {
      type: "row",
      fields: [
        { name: "client", type: "text", label: "Khách hàng", admin: { width: "50%" } },
        { name: "sector", type: "select", label: "Lĩnh vực", required: true, options: sectorOptions, defaultValue: "corporate", admin: { width: "50%" } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "year", type: "text", label: "Năm", admin: { width: "33%" } },
        { name: "status", type: "text", label: "Trạng thái / thời gian", admin: { width: "67%", description: "Ví dụ: Đang thực hiện, 14–15/11/2026" } },
      ],
    },
    { name: "cover", type: "upload", relationTo: "media", label: "Ảnh bìa", admin: { description: "Ảnh hiện trên lưới Tác phẩm (có look chung)." } },
    {
      name: "shape",
      type: "select",
      label: "Kiểu khung trên lưới",
      options: shapeOptions,
      defaultValue: "square",
      required: true,
    },
    { name: "summary", type: "textarea", label: "Brief & cách làm" },
    {
      name: "credits",
      type: "array",
      label: "Credits",
      labels: { singular: "Dòng", plural: "Dòng credits" },
      fields: [{ name: "line", type: "text", label: "Nội dung", required: true }],
    },
    { name: "videoUrl", type: "text", label: "Link video (YouTube / Vimeo)", admin: { description: "Dán link video. Không upload video trực tiếp để web nhẹ." } },
    { name: "gallery", type: "upload", relationTo: "media", hasMany: true, label: "Ảnh chi tiết", admin: { description: "Ảnh gốc, hiển thị nguyên bản ở trang dự án." } },
    {
      name: "sample",
      type: "checkbox",
      label: "Dự án mẫu",
      defaultValue: false,
      admin: { position: "sidebar", description: "Bật: hiện nhãn \"Mẫu\" trên web." },
    },
    {
      name: "tone",
      type: "select",
      label: "Màu khối thay chỗ",
      options: toneOptions,
      defaultValue: "steel",
      admin: { position: "sidebar", description: "Chỉ dùng khi chưa có ảnh bìa." },
    },
  ],
};
