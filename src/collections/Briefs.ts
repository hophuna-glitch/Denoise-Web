import type { CollectionConfig } from "payload";
import { loggedIn } from "./access";
import { sectorOptions } from "./options";

// Bảng brief trong admin. Từ khi web chạy tĩnh trên Cloudflare, form Liên hệ gửi brief về email
// (Web3Forms, xem src/components/ContactForm.tsx) nên bảng này hiện không nhận bản ghi mới; có thể nhập tay.
// Không mở API công khai để tránh spam.
export const Briefs: CollectionConfig = {
  slug: "briefs",
  labels: { singular: "Brief", plural: "Brief khách gửi" },
  admin: {
    useAsTitle: "name",
    group: "Khách hàng",
    defaultColumns: ["name", "company", "phone", "sector", "status", "createdAt"],
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: "status",
      type: "select",
      label: "Trạng thái",
      defaultValue: "new",
      options: [
        { label: "Mới", value: "new" },
        { label: "Đã liên hệ", value: "contacted" },
        { label: "Đã báo giá", value: "quoted" },
        { label: "Xong", value: "done" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "name", type: "text", label: "Tên", required: true },
    {
      type: "row",
      fields: [
        { name: "company", type: "text", label: "Doanh nghiệp / thương hiệu", admin: { width: "50%" } },
        { name: "phone", type: "text", label: "Số điện thoại / Zalo", required: true, admin: { width: "50%" } },
      ],
    },
    { name: "sector", type: "select", label: "Lĩnh vực", options: sectorOptions },
    { name: "brief", type: "textarea", label: "Brief" },
  ],
};
