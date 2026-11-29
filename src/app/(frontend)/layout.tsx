import type { Metadata } from "next";
import "./globals.css";
import { getCms } from "@/lib/cms";

export const metadata: Metadata = {
  title: "DeNoise Production | Studio hình ảnh Hải Phòng",
  description: "Studio hình ảnh tại Hải Phòng: doanh nghiệp, F&B, sản phẩm, sự kiện. We do what we do best.",
};

// Nội dung đọc từ admin mỗi lần tải trang, để sửa trong admin là thấy ngay.
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { design } = await getCms();
  return (
    <html lang="vi" data-font={design.font} style={{ "--glow": design.accent, "--k": String(design.look) } as React.CSSProperties}>
      <body className="look-on antialiased">{children}</body>
    </html>
  );
}
