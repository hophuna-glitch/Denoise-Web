import type { GlobalConfig } from "payload";
import { anyone, loggedIn } from "../collections/access";

// Thiết kế: chỉ cho chọn trong khuôn đã duyệt, để web luôn giữ đúng hệ thiết kế.
export const Design: GlobalConfig = {
  slug: "design",
  label: "Thiết kế",
  admin: { group: "Giao diện" },
  access: { read: anyone, update: loggedIn },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "font",
          type: "select",
          label: "Font",
          defaultValue: "archivo",
          required: true,
          admin: { width: "50%" },
          options: [
            { label: "Archivo (rộng, đậm) – đang dùng", value: "archivo" },
            { label: "Geist (minimal tech)", value: "geist" },
            { label: "Chakra Petch (technical)", value: "chakra" },
            { label: "IBM Plex Condensed (engineering)", value: "plex" },
          ],
        },
        {
          name: "accent",
          type: "select",
          label: "Màu nhấn hero",
          defaultValue: "sage",
          required: true,
          admin: { width: "50%" },
          options: [
            { label: "Sage (xanh xám lá)", value: "sage" },
            { label: "Champagne", value: "champagne" },
            { label: "Dusty mauve (hồng khói)", value: "mauve" },
            { label: "Oxblood (đỏ rượu)", value: "oxblood" },
          ],
        },
      ],
    },
    {
      name: "grain",
      type: "group",
      label: "Hạt ở hero",
      fields: [
        {
          name: "mode",
          type: "radio",
          label: "Kiểu",
          defaultValue: "water",
          options: [
            { label: "Khay nước (nghiêng theo chuột / điện thoại)", value: "water" },
            { label: "Trôi đều", value: "drift" },
            { label: "Tắt", value: "off" },
          ],
          admin: { layout: "horizontal" },
        },
        {
          type: "row",
          fields: [
            { name: "amount", type: "number", label: "Độ dày hạt (%)", defaultValue: 800, min: 50, max: 800, admin: { width: "33%" } },
            { name: "speed", type: "number", label: "Tốc độ (%)", defaultValue: 400, min: 30, max: 400, admin: { width: "33%" } },
            { name: "size", type: "number", label: "Cỡ hạt (%)", defaultValue: 32, min: 25, max: 300, admin: { width: "34%" } },
          ],
        },
      ],
    },
    { name: "look", type: "number", label: "Độ mạnh look chung cho thumbnail (%)", defaultValue: 100, min: 0, max: 150, admin: { description: "0 = ảnh gốc, 100 = mức đã duyệt." } },
    {
      name: "sections",
      type: "array",
      label: "Các khu trên trang chủ",
      labels: { singular: "Khu", plural: "Khu" },
      admin: { description: "Hero luôn ở đầu. Kéo để đổi thứ tự, bỏ chọn \"Hiện\" để ẩn khu." },
      defaultValue: [
        { section: "services", show: true },
        { section: "works", show: true },
        { section: "process", show: true },
        { section: "contact", show: true },
      ],
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "section",
              type: "select",
              label: "Khu",
              required: true,
              admin: { width: "70%" },
              options: [
                { label: "Lĩnh vực (4 thẻ so le)", value: "services" },
                { label: "Tác phẩm (lưới dự án)", value: "works" },
                { label: "Quy trình & số liệu", value: "process" },
                { label: "Liên hệ & form brief", value: "contact" },
              ],
            },
            { name: "show", type: "checkbox", label: "Hiện", defaultValue: true, admin: { width: "30%" } },
          ],
        },
      ],
    },
  ],
};
