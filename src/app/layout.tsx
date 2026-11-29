import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeNoise Production | Studio hình ảnh Hải Phòng",
  description: "Studio hình ảnh tại Hải Phòng: doanh nghiệp, F&B, sản phẩm, sự kiện. We do what we do best.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className="look-on antialiased">{children}</body>
    </html>
  );
}
