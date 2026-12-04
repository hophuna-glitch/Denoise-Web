import { site } from "@/content/site";

// Địa chỉ gốc của web (dùng cho canonical, sitemap, dữ liệu có cấu trúc). Đổi bằng NEXT_PUBLIC_SITE_URL nếu đổi tên miền.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://denoiseproduction.vn").replace(/\/$/, "");

export const abs = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

// Doanh nghiệp địa phương (Google Maps / tìm kiếm). Chỉ dùng thông tin thật đã có của studio.
export const localBusiness = (over?: { phone?: string; email?: string; address?: string; instagram?: string }) => {
  const phone = over?.phone || site.phone;
  const instagram = over?.instagram || site.instagram;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#studio`,
    name: site.name,
    description:
      "Studio quay phim, chụp ảnh tại Hải Phòng: clip và TVC doanh nghiệp, chụp ảnh sản phẩm và F&B, quay chụp sự kiện, Music Video, tư vấn xây kênh, cho thuê thiết bị quay chụp.",
    url: SITE_URL,
    telephone: `+84${phone.replace(/\D/g, "").replace(/^0/, "")}`,
    email: over?.email || site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: over?.address || site.address,
      addressLocality: "Ngô Quyền",
      addressRegion: "Hải Phòng",
      addressCountry: "VN",
    },
    areaServed: { "@type": "City", name: "Hải Phòng" },
    sameAs: [`https://www.instagram.com/${instagram}`],
  };
};
