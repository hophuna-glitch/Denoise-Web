import type { GlobalConfig } from "payload";
import { anyone, loggedIn } from "../collections/access";

// Bảng giá công khai trên 4 trang dịch vụ. Chưa nhập dòng nào thì trang dịch vụ KHÔNG hiện bảng giá (không hiện số bịa).
export const Prices: GlobalConfig = {
  slug: "prices",
  label: "Bảng giá",
  admin: { group: "Nội dung", description: "Giá hiện công khai trên từng trang dịch vụ. Để trống thì không hiện bảng giá." },
  access: { read: anyone, update: loggedIn },
  fields: [
    {
      name: "note",
      type: "textarea",
      label: "Ghi chú chung dưới bảng giá",
      admin: { description: "Ví dụ: giá đã/chưa gồm VAT, giá có thể thay đổi theo brief. Chữ này hiện dưới mọi bảng giá." },
    },
    {
      name: "rows",
      type: "array",
      label: "Các dòng giá",
      labels: { singular: "Dòng giá", plural: "Dòng giá" },
      admin: { description: "Kéo để đổi thứ tự. Mỗi dòng thuộc một trang dịch vụ." },
      fields: [
        {
          name: "service",
          type: "select",
          label: "Trang dịch vụ",
          required: true,
          options: [
            { label: "Quay chụp doanh nghiệp", value: "quay-chup-doanh-nghiep" },
            { label: "Chụp ảnh sản phẩm & F&B", value: "chup-anh-san-pham-fnb" },
            { label: "Quay chụp sự kiện", value: "quay-chup-su-kien" },
            { label: "Music Video", value: "music-video" },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "item", type: "text", label: "Hạng mục", required: true, admin: { width: "35%" } },
            { name: "detail", type: "text", label: "Bao gồm", admin: { width: "40%" } },
            { name: "price", type: "text", label: "Giá", required: true, admin: { width: "25%", description: "Ví dụ: Từ 3.000.000đ" } },
          ],
        },
      ],
    },
  ],
};
