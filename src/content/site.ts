// Nội dung demo. Mọi số liệu, tên khách, dự án dưới đây là PLACEHOLDER — thay bằng dữ liệu thật trước khi public.
// Sau bước back end, phần `works` sẽ được đọc từ database thay vì file này.

export type Tone = "ember" | "teal" | "olive" | "dusk" | "cream" | "ink";

export const site = {
  name: "DeNoise Production",
  short: "DeNoise",
  city: "Hải Phòng",
  tagline: "Lọc bỏ tạp âm, giữ lại câu chuyện.",
  intro: "Studio sản xuất hình ảnh cho doanh nghiệp, F&B, sản phẩm và sự kiện.",
  phone: "0900 000 000",
  email: "hello@denoise.vn",
  address: "Hải Phòng, Việt Nam",
  stats: [
    { value: "120+", label: "Dự án đã giao" },
    { value: "60+", label: "Thương hiệu đồng hành" },
    { value: "4", label: "Mảng chuyên sâu" },
  ],
};

export const nav = [
  { href: "#services", label: "Dịch vụ" },
  { href: "#works", label: "Dự án" },
  { href: "#process", label: "Quy trình" },
  { href: "#contact", label: "Liên hệ" },
];

export const sectors: {
  key: string;
  title: string;
  en: string;
  kicker: string;
  note: string;
  tone: Tone;
  offset: string;
}[] = [
  {
    key: "corporate",
    title: "Doanh nghiệp",
    en: "Corporate",
    kicker: "Brand film · Profile",
    note: "Phim giới thiệu, chân dung lãnh đạo, hình ảnh nhà máy và đội ngũ.",
    tone: "ink",
    offset: "lg:mt-24",
  },
  {
    key: "fnb",
    title: "F&B",
    en: "Food & Beverage",
    kicker: "Menu · Social content",
    note: "Food styling, ảnh menu, video ngắn cho nhà hàng, cafe, chuỗi đồ uống.",
    tone: "ember",
    offset: "lg:mt-0",
  },
  {
    key: "product",
    title: "Sản phẩm",
    en: "Product",
    kicker: "Packshot · E-commerce",
    note: "Packshot, key visual, ảnh lifestyle cho sàn TMĐT và quảng cáo.",
    tone: "olive",
    offset: "lg:mt-40",
  },
  {
    key: "event",
    title: "Sự kiện",
    en: "Events",
    kicker: "Recap · Livestream",
    note: "Ghi hình, chụp ảnh, recap film trong ngày cho hội nghị, khai trương, lễ ra mắt.",
    tone: "teal",
    offset: "lg:mt-12",
  },
];

export const works: {
  slug: string;
  title: string;
  client: string;
  sector: string;
  year: string;
  tone: Tone;
  size: "tall" | "wide" | "square";
}[] = [
  { slug: "mua-thu-ca-phe", title: "Mùa thu trong ly", client: "Chuỗi cafe [tên khách]", sector: "F&B", year: "2026", tone: "ember", size: "tall" },
  { slug: "nha-may-xanh", title: "Nhà máy không ngủ", client: "[Doanh nghiệp sản xuất]", sector: "Doanh nghiệp", year: "2026", tone: "ink", size: "wide" },
  { slug: "packshot-gom", title: "Gốm và ánh sáng", client: "[Thương hiệu gốm]", sector: "Sản phẩm", year: "2025", tone: "cream", size: "square" },
  { slug: "le-ra-mat", title: "Một đêm ra mắt", client: "[Sự kiện]", sector: "Sự kiện", year: "2025", tone: "dusk", size: "square" },
  { slug: "hoi-nghi", title: "Hội nghị khách hàng", client: "[Doanh nghiệp]", sector: "Sự kiện", year: "2025", tone: "ink", size: "square" },
  { slug: "tinh-dau", title: "Chai nhỏ, mùi lớn", client: "[Thương hiệu mỹ phẩm]", sector: "Sản phẩm", year: "2025", tone: "olive", size: "tall" },
  { slug: "menu-hai-san", title: "Vị biển Hải Phòng", client: "[Nhà hàng hải sản]", sector: "F&B", year: "2025", tone: "teal", size: "wide" },
  { slug: "chan-dung-lanh-dao", title: "Người đứng sau", client: "[Doanh nghiệp]", sector: "Doanh nghiệp", year: "2025", tone: "ember", size: "square" },
];

export const process = [
  { no: "01", title: "Brief", text: "Nghe mục tiêu kinh doanh, kênh phát hành, ngân sách. Chốt điều cần nói." },
  { no: "02", title: "Pre-production", text: "Moodboard, shotlist, kịch bản, casting, location, lịch quay." },
  { no: "03", title: "Production", text: "Đạo diễn, DOP, ánh sáng, food/product styling tại set." },
  { no: "04", title: "Post-production", text: "Dựng, chỉnh màu, retouch, xuất đúng định dạng từng kênh." },
];
