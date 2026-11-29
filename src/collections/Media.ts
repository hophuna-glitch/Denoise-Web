import type { CollectionConfig } from "payload";
import { anyone, loggedIn } from "./access";

// Ảnh upload. File gốc giữ nguyên; Payload tạo thêm bản thu nhỏ để web tải nhanh.
// Look chung của studio áp ở lớp hiển thị (CSS) cho thumbnail, không ghi đè file.
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Ảnh", plural: "Thư viện ảnh" },
  admin: { group: "Nội dung", description: "Kéo thả ảnh vào đây. Ảnh gốc được giữ nguyên." },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*"],
    imageSizes: [
      { name: "thumb", width: 900 },
      { name: "large", width: 2000 },
    ],
    adminThumbnail: "thumb",
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Mô tả ảnh",
      admin: { description: "Một câu ngắn mô tả ảnh (cho Google và người khiếm thị)." },
    },
  ],
};
