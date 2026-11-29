// Dữ liệu THẬT: thông tin liên hệ và 4 dự án lấy từ fanpage DeNoise Production.
// Dữ liệu MẪU (sample: true): F&B và Sản phẩm, chờ studio bổ sung — luôn hiển thị nhãn "Mẫu".
// Sau bước back end, `works` sẽ đọc từ database.

export type Tone = "steel" | "ember" | "dusk" | "amber" | "sand" | "moss";
export type SectorKey = "corporate" | "fnb" | "product" | "event" | "music";

export const site = {
  name: "DeNoise Production",
  slogan: "We do what we do best.",
  intro: "Studio hình ảnh tại Hải Phòng: doanh nghiệp, F&B, sản phẩm, sự kiện.",
  phone: "033 301 7271",
  phoneHref: "tel:+84333017271",
  email: "denoiseproductionhouse@gmail.com",
  address: "Số 1 Lô 8A Lê Hồng Phong, Đằng Giang, Ngô Quyền, Hải Phòng",
  instagram: "denoise.production",
  instagramHref: "https://www.instagram.com/denoise.production",
  hours: "Luôn mở cửa",
};

export const nav = [
  { href: "/#works", label: "Dự án" },
  { href: "/#services", label: "Dịch vụ" },
  { href: "/#process", label: "Quy trình" },
  { href: "/#contact", label: "Liên hệ" },
];

export const sectors: Record<
  SectorKey,
  { title: string; short: string; tone: Tone; lead: string; deliverables: string[]; fit: string }
> = {
  corporate: {
    title: "Doanh nghiệp",
    short: "Doanh nghiệp",
    tone: "steel",
    lead: "Phim giới thiệu, hình ảnh nhà máy, chân dung lãnh đạo, tư liệu dự án.",
    deliverables: ["Brand film / phim giới thiệu", "Ảnh nhà máy, sản xuất, đội ngũ", "Phóng sự tiến độ dự án"],
    fit: "Nhà sản xuất, bất động sản, đơn vị cần hồ sơ hình ảnh nghiêm túc.",
  },
  fnb: {
    title: "F&B",
    short: "F&B",
    tone: "amber",
    lead: "Ảnh menu, video ngắn và food styling cho nhà hàng, cafe, chuỗi đồ uống.",
    deliverables: ["Ảnh menu, signature dish", "Video ngắn cho Reels, TikTok", "Bộ ảnh khai trương"],
    fit: "Quán mới mở, chuỗi cần đồng bộ hình ảnh, thương hiệu ra món mới.",
  },
  product: {
    title: "Sản phẩm",
    short: "Sản phẩm",
    tone: "sand",
    lead: "Packshot, key visual và ảnh lifestyle cho sàn thương mại điện tử và quảng cáo.",
    deliverables: ["Packshot nền sạch", "Key visual quảng cáo", "Video sản phẩm 15–30 giây"],
    fit: "Thương hiệu bán trên sàn, nhà sản xuất cần catalogue.",
  },
  event: {
    title: "Sự kiện",
    short: "Sự kiện",
    tone: "ember",
    lead: "Quay, chụp và dựng recap cho roadshow, hội nghị, lễ ra mắt, teambuilding.",
    deliverables: ["Recap film trong ngày", "Bộ ảnh sự kiện", "Livestream, highlight cho mạng xã hội"],
    fit: "Doanh nghiệp, câu lạc bộ, đơn vị tổ chức sự kiện.",
  },
  music: {
    title: "Music & Culture",
    short: "Music",
    tone: "dusk",
    lead: "MV, BTS và nội dung văn hóa đường phố. Nơi chúng tôi thử ánh sáng táo bạo nhất.",
    deliverables: ["Music video", "Vlog hậu trường", "Phóng sự văn hóa"],
    fit: "Nghệ sĩ, nhóm nhảy, đơn vị tổ chức sự kiện văn hóa.",
  },
};

export type Work = {
  slug: string;
  title: string;
  client: string;
  sector: SectorKey;
  year: string;
  tone: Tone;
  shape: "tall" | "wide" | "square";
  status?: string; // trạng thái dự án
  summary: string;
  role: string[]; // credits ngắn
  sample?: boolean;
};

export const works: Work[] = [
  {
    slug: "union-marina",
    title: "Hành trình Union Marina",
    client: "Union Marina",
    sector: "corporate",
    year: "2026",
    tone: "steel",
    shape: "wide",
    status: "Đang thực hiện",
    summary:
      "Hai buổi scout tại hiện trường: khảo sát bối cảnh, đánh giá điều kiện ghi hình, tìm hiểu sản phẩm, trao đổi mục tiêu truyền thông với khách và dựng phương án dự phòng cho từng tình huống.",
    role: ["Khảo sát hiện trường", "Kế hoạch sản xuất", "Quay phim doanh nghiệp"],
  },
  {
    slug: "mercedes-benz-roadshow",
    title: "Roadshow Vân Đồn",
    client: "CLB Mercedes-Benz Vietnam",
    sector: "event",
    year: "2026",
    tone: "ember",
    shape: "tall",
    status: "14–15/11/2026",
    summary: "Đồng hành cùng CLB Mercedes-Benz Vietnam trong sự kiện roadshow kết hợp teambuilding tại Vân Đồn, ngày 14–15/11/2026.",
    role: ["Quay recap sự kiện", "Chụp ảnh", "Hậu kỳ"],
  },
  {
    slug: "pull-up-in-my-mind",
    title: "Pull Up In My Mind",
    client: "Rollin",
    sector: "music",
    year: "2026",
    tone: "dusk",
    shape: "square",
    summary:
      "MV cùng rapper trẻ Rollin. Ba từ khóa: năng lượng, nhiệt huyết, cháy bỏng. Đầu tư nhiều vào hiệu ứng ánh sáng để linh hồn video đi qua từng khung hình.",
    role: ["Executive Producer: Denoise Production", "Ánh sáng, quay phim, dựng, chỉnh màu", "BTS vlog + ảnh hậu trường"],
  },
  {
    slug: "os-street-jam",
    title: "OS Street Jam",
    client: "OScrew",
    sector: "event",
    year: "2026",
    tone: "moss",
    shape: "square",
    summary:
      "Tài trợ Media cho OS Street Jam: quay phim, chụp ảnh, hậu kỳ, và lắng nghe nhịp đập của văn hóa đường phố hip-hop.",
    role: ["Tài trợ Media", "Quay phim, chụp ảnh", "Hậu kỳ"],
  },
  {
    slug: "mau-fnb-1",
    title: "Dự án F&B mẫu 01",
    client: "[Tên khách]",
    sector: "fnb",
    year: "—",
    tone: "amber",
    shape: "tall",
    sample: true,
    summary: "Vị trí dành cho dự án F&B thật. Studio sẽ cập nhật ảnh, video và credits.",
    role: ["Ảnh menu", "Video ngắn", "Food styling"],
  },
  {
    slug: "mau-product-1",
    title: "Dự án sản phẩm mẫu 01",
    client: "[Tên khách]",
    sector: "product",
    year: "—",
    tone: "sand",
    shape: "square",
    sample: true,
    summary: "Vị trí dành cho dự án sản phẩm thật. Studio sẽ cập nhật ảnh, video và credits.",
    role: ["Packshot", "Key visual", "Video sản phẩm"],
  },
  {
    slug: "mau-fnb-2",
    title: "Dự án F&B mẫu 02",
    client: "[Tên khách]",
    sector: "fnb",
    year: "—",
    tone: "amber",
    shape: "wide",
    sample: true,
    summary: "Vị trí dành cho dự án F&B thật. Studio sẽ cập nhật ảnh, video và credits.",
    role: ["Ảnh menu", "Video ngắn"],
  },
  {
    slug: "mau-product-2",
    title: "Dự án sản phẩm mẫu 02",
    client: "[Tên khách]",
    sector: "product",
    year: "—",
    tone: "sand",
    shape: "square",
    sample: true,
    summary: "Vị trí dành cho dự án sản phẩm thật. Studio sẽ cập nhật ảnh, video và credits.",
    role: ["Packshot", "Video sản phẩm"],
  },
];

// Tên khách đã đăng công khai trên fanpage. Cần xác nhận được phép hiển thị trước khi public.
export const clients = ["CLB Mercedes-Benz Vietnam", "Union Marina", "Thiên Phúc Group", "OS Street Jam", "Rollin"];

export const process = [
  { no: "01", title: "Khảo sát", text: "Đến hiện trường, đo điều kiện ánh sáng và âm thanh, nghe mục tiêu truyền thông của khách." },
  { no: "02", title: "Phương án", text: "Kịch bản, shotlist và phương án dự phòng cho từng tình huống có thể phát sinh." },
  { no: "03", title: "Sản xuất", text: "Đạo diễn, DOP, ánh sáng, thu âm sạch tại set. Một đầu mối cho cả ekip." },
  { no: "04", title: "Hậu kỳ & bàn giao", text: "Dựng, chỉnh màu, retouch, xuất đúng định dạng cho từng kênh." },
];

// Thẻ dịch vụ so le ở trang chủ: nhãn kỹ thuật + tên tiếng Anh
export const sectorCards: { key: SectorKey; kicker: string; en: string }[] = [
  { key: "corporate", kicker: "Brand film · Profile", en: "Corporate" },
  { key: "fnb", kicker: "Menu · Social content", en: "Food & Beverage" },
  { key: "product", kicker: "Packshot · E-commerce", en: "Product" },
  { key: "event", kicker: "Recap · Livestream", en: "Events" },
];
