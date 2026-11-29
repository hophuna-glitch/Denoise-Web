import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Tài khoản", plural: "Tài khoản quản trị" },
  admin: { useAsTitle: "email", group: "Hệ thống" },
  auth: true,
  fields: [{ name: "name", type: "text", label: "Tên" }],
};
