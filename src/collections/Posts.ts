import type { CollectionConfig } from "payload";
import { loggedIn } from "./access";
import { sectorOptions } from "./options";
import { markdownToContent, parseMarkdownPost } from "./posts/fromMarkdown";
import { slugify } from "./Projects";

// Bài viết SEO. AI viết nháp (Markdown), người trong team đọc, sửa, gắn ảnh rồi mới đăng.
// Ba đường đưa bài vào: dán vào ô "Dán bài từ AI", lệnh nhập file .md, hoặc API của admin.
// Chi tiết: docs/seo-guide.md.
export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Bài viết", plural: "Bài viết" },
  admin: {
    useAsTitle: "title",
    group: "Nội dung",
    defaultColumns: ["title", "sector", "_status", "reviewed", "publishOn", "publishedAt"],
    description:
      "AI chỉ tạo bản nháp. Bài chỉ đăng được khi đã tích “Đã có người đọc duyệt”. Đã duyệt mà chưa bấm Đăng: máy văn phòng tự đăng dần (xem Hẹn ngày đăng).",
  },
  versions: { drafts: true, maxPerDoc: 20 },
  access: {
    // Người ngoài chỉ thấy bài đã đăng
    read: ({ req }) => (req.user ? true : { _status: { equals: "published" } }),
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  hooks: {
    beforeValidate: [
      async ({ data, req }) => {
        if (!data?.markdown?.trim()) return data;
        const p = parseMarkdownPost(data.markdown);
        // Ô đã điền tay thì giữ, chỉ lấp ô còn trống
        data.title ||= p.title;
        // Hook của ô Đường dẫn chạy trước hook này, lúc tiêu đề còn trống, nên tự tạo đường dẫn ở đây
        data.slug ||= slugify(p.slug || data.title || "");
        data.excerpt ||= p.excerpt;
        data.sector ||= p.sector;
        data.sourceNotes ||= p.sourceNotes;
        data.seo = {
          ...data.seo,
          metaTitle: data.seo?.metaTitle || p.metaTitle,
          metaDescription: data.seo?.metaDescription || p.metaDescription,
          focusKeyword: data.seo?.focusKeyword || p.focusKeyword,
        };
        if (p.body) data.content = await markdownToContent(p.body, req.payload.config);
        data.aiAssisted = true;
        data.markdown = "";
        return data;
      },
    ],
    beforeChange: [
      ({ data }) => {
        if (data._status === "published" && !data.publishedAt) data.publishedAt = new Date().toISOString();
        return data;
      },
    ],
  },
  fields: [
    { name: "title", type: "text", label: "Tiêu đề", required: true },
    {
      name: "slug",
      type: "text",
      label: "Đường dẫn",
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "Để trống: tự tạo từ tiêu đề. Web: /bai-viet/<đường dẫn>." },
      hooks: {
        beforeValidate: [({ value, data }) => (value ? slugify(value) : data?.title ? slugify(data.title) : value)],
      },
    },
    {
      type: "collapsible",
      label: "Dán bài từ AI (Markdown)",
      admin: { initCollapsed: false },
      fields: [
        {
          name: "markdown",
          type: "textarea",
          label: "Bài Markdown",
          admin: {
            rows: 10,
            description:
              "Dán nguyên câu trả lời của ChatGPT / Claude / Gemini (đúng mẫu trong docs/seo-guide.md) rồi bấm Lưu nháp. Nội dung sẽ chuyển vào ô Nội dung bên dưới và ô này tự xóa. Dán lại là ghi đè nội dung cũ.",
          },
        },
      ],
    },
    {
      name: "excerpt",
      type: "textarea",
      label: "Tóm tắt",
      maxLength: 300,
      admin: { description: "1–2 câu hiện ở danh sách bài và dưới tiêu đề." },
    },
    { name: "cover", type: "upload", relationTo: "media", label: "Ảnh bìa", admin: { description: "Ảnh thật của studio. Không dùng ảnh AI hay ảnh lấy trên mạng." } },
    { name: "content", type: "richText", label: "Nội dung" },
    {
      type: "row",
      fields: [
        { name: "sector", type: "select", label: "Lĩnh vực", options: sectorOptions, admin: { width: "50%" } },
        {
          name: "relatedProjects",
          type: "relationship",
          relationTo: "projects",
          hasMany: true,
          label: "Dự án liên quan",
          admin: { width: "50%", description: "Dự án thật làm dẫn chứng, hiện cuối bài." },
        },
      ],
    },
    {
      name: "seo",
      type: "group",
      label: "SEO",
      fields: [
        {
          name: "metaTitle",
          type: "text",
          label: "Tiêu đề trên Google",
          maxLength: 70,
          admin: { description: "Khoảng 50–60 ký tự, có từ khóa chính. Để trống: dùng tiêu đề bài." },
        },
        {
          name: "metaDescription",
          type: "textarea",
          label: "Mô tả trên Google",
          maxLength: 170,
          admin: { description: "Khoảng 140–160 ký tự. Để trống: dùng phần tóm tắt." },
        },
        { name: "focusKeyword", type: "text", label: "Từ khóa chính", admin: { description: "Ví dụ: quay phim doanh nghiệp Hải Phòng. Chỉ để team theo dõi." } },
      ],
    },
    {
      name: "reviewed",
      type: "checkbox",
      label: "Đã có người đọc duyệt",
      admin: { position: "sidebar", description: "Đã kiểm tra giá, chính sách, tên khách, số liệu là thật. Bắt buộc trước khi đăng." },
      validate: (value: boolean | null | undefined, { data }: { data: Partial<{ _status: string }> }) =>
        data?._status === "published" && !value ? "Cần người trong team đọc duyệt trước khi đăng (tích ô này)." : true,
    },
    {
      name: "publishOn",
      type: "date",
      label: "Hẹn ngày đăng",
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayOnly", displayFormat: "dd/MM/yyyy" },
        description:
          "Chỉ áp dụng cho bài đã tích duyệt. Có ngày: máy văn phòng tự đăng từ ngày đó. Để trống: vào hàng chờ, mỗi lượt đăng 1 bài. Muốn đăng ngay thì bấm Đăng.",
      },
    },
    { name: "aiAssisted", type: "checkbox", label: "Bản nháp do AI viết", admin: { position: "sidebar", readOnly: true } },
    {
      name: "publishedAt",
      type: "date",
      label: "Ngày đăng",
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "dd/MM/yyyy" }, description: "Để trống: lấy ngày bấm Đăng." },
    },
    {
      name: "sourceNotes",
      type: "textarea",
      label: "Ghi chú nguồn (nội bộ)",
      admin: { position: "sidebar", description: "Bài dựa trên tài liệu nào, ai cung cấp. Không hiện trên web." },
    },
  ],
};
