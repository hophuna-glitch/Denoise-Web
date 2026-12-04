// Dữ liệu có cấu trúc (schema.org) cho Google và các công cụ AI. Chỉ chứa thông tin thật của studio.
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
