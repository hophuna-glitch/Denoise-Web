import type { SectorKey, Tone } from "./site";

// 4 trang dịch vụ (SEO). BẢN NHÁP: nội dung bám đúng danh sách dịch vụ studio đã cung cấp, studio duyệt và sửa lại.
// Không đưa số liệu, tên khách, thời gian bàn giao hay giá ở đây (giá nhập trong admin: Bảng giá).

export type ServiceSlug = "quay-chup-doanh-nghiep" | "chup-anh-san-pham-fnb" | "quay-chup-su-kien" | "music-video";

export type Service = {
  slug: ServiceSlug;
  nav: string; // tên ngắn cho liên kết
  en: string;
  h1: string;
  title: string; // thẻ <title>, tối đa ~60 ký tự
  description: string; // meta description, tối đa ~155 ký tự
  tone: Tone;
  sectors: SectorKey[]; // lấy dự án liên quan theo lĩnh vực
  lead: string[];
  deliver: { title: string; text: string }[];
  fit: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "quay-chup-doanh-nghiep",
    nav: "Quay chụp doanh nghiệp",
    en: "Corporate",
    h1: "Quay chụp doanh nghiệp tại Hải Phòng",
    title: "Quay clip, ảnh doanh nghiệp Hải Phòng | DeNoise Production",
    description:
      "DeNoise Production quay clip giới thiệu doanh nghiệp, TVC, video quảng cáo và chụp ảnh profile doanh nghiệp tại Hải Phòng. Nhận báo giá theo brief.",
    tone: "steel",
    sectors: ["corporate"],
    lead: [
      "DeNoise Production là team sản xuất hình ảnh tại Hải Phòng, chuyên quay clip giới thiệu doanh nghiệp, TVC, video quảng cáo và chụp ảnh profile doanh nghiệp.",
      "Chúng tôi đến tận nơi: nhà máy, văn phòng, công trình. Khảo sát hiện trường trước, chốt phương án rồi mới quay, để hình ảnh nói đúng điều doanh nghiệp muốn nói với khách hàng và đối tác.",
    ],
    deliver: [
      { title: "Clip giới thiệu doanh nghiệp", text: "Brand film và phim giới thiệu công ty, nhà máy, đội ngũ và quy trình sản xuất." },
      { title: "TVC, video quảng cáo", text: "Phim quảng cáo cho sản phẩm và dịch vụ, định dạng theo từng kênh phát hành." },
      { title: "Ảnh profile doanh nghiệp", text: "Ảnh nhà máy, văn phòng, sản xuất, chân dung lãnh đạo và đội ngũ cho hồ sơ năng lực." },
      { title: "Phóng sự tiến độ dự án", text: "Ghi lại tiến độ công trình, dự án theo từng giai đoạn." },
    ],
    fit: ["Nhà sản xuất cần hồ sơ hình ảnh nghiêm túc", "Bất động sản, công trình, đơn vị có dự án dài hạn", "Doanh nghiệp cần clip giới thiệu cho website, hội chợ, đấu thầu"],
    faq: [
      { q: "DeNoise Production quay chụp doanh nghiệp ở đâu?", a: "Studio đặt tại Ngô Quyền, Hải Phòng và phục vụ chủ yếu tại Hải Phòng. Dự án ở tỉnh khác vẫn nhận theo brief, ví dụ chúng tôi từng làm sự kiện tại Vân Đồn." },
      { q: "Quy trình làm một clip doanh nghiệp gồm những bước nào?", a: "Bốn bước: khảo sát hiện trường, lên phương án và kịch bản, quay chụp, rồi hậu kỳ (dựng, chỉnh màu, xuất định dạng theo từng kênh)." },
      { q: "Doanh nghiệp cần chuẩn bị gì trước khi quay?", a: "Mục tiêu truyền thông, kênh sẽ phát hành và quyền ra vào hiện trường. Phần còn lại chúng tôi trao đổi và chốt trong buổi khảo sát." },
      { q: "Có chụp ảnh profile cho cả cá nhân không?", a: "Có. Ngoài ảnh profile doanh nghiệp, chúng tôi chụp ảnh profile cá nhân và xây dựng hình ảnh thương hiệu cá nhân." },
    ],
  },
  {
    slug: "chup-anh-san-pham-fnb",
    nav: "Chụp ảnh sản phẩm & F&B",
    en: "Product & F&B",
    h1: "Chụp ảnh sản phẩm và F&B tại Hải Phòng",
    title: "Chụp ảnh sản phẩm, F&B Hải Phòng | DeNoise Production",
    description:
      "Chụp ảnh sản phẩm, packshot, food styling, ảnh menu và video ngắn cho brand sản phẩm, nhà hàng, quán cafe tại Hải Phòng. DeNoise Production nhận báo giá theo brief.",
    tone: "amber",
    sectors: ["product", "fnb"],
    lead: [
      "DeNoise Production quay chụp truyền thông cho brand sản phẩm và F&B tại Hải Phòng: ảnh sản phẩm, packshot, food styling, ảnh menu và video ngắn cho mạng xã hội.",
      "Chúng tôi làm hình ảnh để bán được hàng, không chỉ để đẹp: ảnh đồng bộ một phong cách, đủ định dạng cho sàn thương mại điện tử, website, menu và quảng cáo.",
    ],
    deliver: [
      { title: "Packshot, ảnh sản phẩm", text: "Ảnh nền sạch cho sàn thương mại điện tử và catalogue." },
      { title: "Key visual, ảnh lifestyle", text: "Hình ảnh quảng cáo và ảnh bối cảnh cho chiến dịch của thương hiệu." },
      { title: "Food styling, ảnh menu", text: "Ảnh signature dish và menu cho nhà hàng, quán cafe, chuỗi đồ uống." },
      { title: "Video ngắn", text: "Video sản phẩm và video cho Reels, TikTok, bộ ảnh khai trương." },
    ],
    fit: ["Thương hiệu bán trên sàn thương mại điện tử", "Quán mới mở, nhà hàng, chuỗi đồ uống cần đồng bộ hình ảnh", "Nhà sản xuất cần catalogue và ảnh quảng cáo"],
    faq: [
      { q: "Studio chụp ảnh sản phẩm ở Hải Phòng có nhận quay video ngắn không?", a: "Có. Ngoài ảnh, chúng tôi quay video sản phẩm và video ngắn cho Reels, TikTok, cùng bộ ảnh khai trương." },
      { q: "Có thể chụp tại cửa hàng hoặc nhà máy của chúng tôi không?", a: "Được. Chúng tôi chụp tại studio hoặc đến tận nơi (on location) tuỳ sản phẩm và mục tiêu." },
      { q: "Ảnh được bàn giao ở định dạng nào?", a: "Xuất theo từng kênh sử dụng: sàn thương mại điện tử, website, menu in, mạng xã hội. Định dạng cụ thể thống nhất trong báo giá." },
      { q: "F&B và sản phẩm khác nhau thế nào khi chụp?", a: "F&B cần food styling và ánh sáng giữ được màu món ăn; sản phẩm cần packshot nền sạch và key visual. Chúng tôi lên phương án riêng cho từng loại." },
    ],
  },
  {
    slug: "quay-chup-su-kien",
    nav: "Quay chụp sự kiện",
    en: "Events",
    h1: "Quay chụp sự kiện tại Hải Phòng",
    title: "Quay chụp sự kiện tại Hải Phòng | DeNoise Production",
    description:
      "Quay phim, chụp ảnh sự kiện tại Hải Phòng: hội nghị, roadshow, ra mắt, khai trương. Recap film trong ngày, bộ ảnh, livestream. DeNoise Production nhận báo giá theo brief.",
    tone: "ember",
    sectors: ["event"],
    lead: [
      "DeNoise Production quay chụp mọi thể loại sự kiện tại Hải Phòng và các tỉnh lân cận: hội nghị, roadshow, ra mắt sản phẩm, khai trương.",
      "Chúng tôi ghi lại sự kiện đủ nhanh để bạn đăng ngay trong ngày: recap film, bộ ảnh và highlight cho mạng xã hội, kèm bản hoàn chỉnh sau hậu kỳ.",
    ],
    deliver: [
      { title: "Recap film trong ngày", text: "Phim tóm tắt sự kiện, dựng nhanh để chia sẻ ngay." },
      { title: "Bộ ảnh sự kiện", text: "Ảnh toàn cảnh, khách mời, chi tiết và khoảnh khắc chọn lọc." },
      { title: "Livestream, highlight", text: "Phát trực tiếp và đoạn highlight cho mạng xã hội." },
      { title: "Hậu kỳ hoàn chỉnh", text: "Dựng, chỉnh màu, xuất đúng định dạng cho từng kênh." },
    ],
    fit: ["Doanh nghiệp tổ chức hội nghị, roadshow, ra mắt", "Câu lạc bộ, hội nhóm tổ chức sự kiện", "Đơn vị tổ chức sự kiện cần ekip quay chụp đáng tin cậy"],
    faq: [
      { q: "Quay chụp sự kiện ở Hải Phòng gồm những gì?", a: "Quay recap, chụp ảnh sự kiện, livestream và highlight cho mạng xã hội, kèm hậu kỳ. Phạm vi cụ thể thống nhất theo brief." },
      { q: "Có nhận sự kiện ở tỉnh khác không?", a: "Có. Chúng tôi từng đồng hành sự kiện roadshow kết hợp teambuilding của CLB Mercedes-Benz Vietnam tại Vân Đồn." },
      { q: "Cần báo trước bao lâu để đặt lịch?", a: "Báo càng sớm càng tốt để chúng tôi khảo sát địa điểm và sắp xếp ekip. Bạn gửi brief qua form hoặc gọi trực tiếp để chốt lịch." },
      { q: "Sự kiện nhỏ có nhận không?", a: "Có. Chúng tôi lên phương án theo quy mô và ngân sách của sự kiện." },
    ],
  },
  {
    slug: "music-video",
    nav: "Music Video",
    en: "Music & Culture",
    h1: "Quay Music Video tại Hải Phòng",
    title: "Quay Music Video tại Hải Phòng | DeNoise Production",
    description:
      "DeNoise Production quay Music Video, vlog hậu trường (BTS) và phóng sự văn hóa tại Hải Phòng cho nghệ sĩ, nhóm nhảy, đơn vị tổ chức sự kiện văn hóa.",
    tone: "dusk",
    sectors: ["music"],
    lead: [
      "DeNoise Production quay Music Video, vlog hậu trường và phóng sự văn hóa tại Hải Phòng. Đây là nơi chúng tôi thử ánh sáng và góc máy táo bạo nhất.",
      "Từ ý tưởng, concept hình ảnh, quay đến hậu kỳ chỉnh màu, chúng tôi làm việc cùng nghệ sĩ để hình ảnh phục vụ đúng bài hát.",
    ],
    deliver: [
      { title: "Music Video", text: "Lên concept, quay và hậu kỳ trọn gói cho MV." },
      { title: "Vlog hậu trường (BTS)", text: "Ghi lại quá trình làm MV để chia sẻ cùng khán giả." },
      { title: "Phóng sự văn hóa", text: "Nội dung về âm nhạc, văn hóa đường phố và cộng đồng." },
      { title: "Chụp concept, du lịch", text: "Bộ ảnh concept và ảnh du lịch cho cá nhân, nhóm." },
    ],
    fit: ["Nghệ sĩ, ca sĩ, nhóm nhạc", "Nhóm nhảy và cộng đồng văn hóa đường phố", "Đơn vị tổ chức sự kiện văn hóa"],
    faq: [
      { q: "DeNoise Production có nhận quay Music Video không?", a: "Có. Chúng tôi quay MV, vlog hậu trường và phóng sự văn hóa, trong đó có MV Pull Up In My Mind của Rollin." },
      { q: "Quy trình làm một MV như thế nào?", a: "Trao đổi bài hát và ý tưởng, lên concept và shotlist, quay, rồi hậu kỳ dựng và chỉnh màu." },
      { q: "Có thể quay MV ngoài Hải Phòng không?", a: "Có thể, tuỳ concept. Địa điểm và lịch quay được thống nhất trong phương án." },
      { q: "Ngoài MV, có chụp ảnh concept cho nghệ sĩ không?", a: "Có. Chúng tôi chụp concept, ảnh profile cá nhân và du lịch." },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

// Thẻ lĩnh vực trên trang chủ -> trang dịch vụ tương ứng
export const serviceForSector: Record<SectorKey, ServiceSlug> = {
  corporate: "quay-chup-doanh-nghiep",
  fnb: "chup-anh-san-pham-fnb",
  product: "chup-anh-san-pham-fnb",
  event: "quay-chup-su-kien",
  music: "music-video",
};

// Dịch vụ khác (chưa có trang riêng): nhắc ở mọi trang dịch vụ để Google hiểu phạm vi studio
export const otherServices = [
  "Tư vấn xây kênh",
  "Xây dựng thương hiệu cá nhân, chụp ảnh profile cá nhân",
  "Chụp concept, du lịch",
  "Cho thuê thiết bị quay chụp",
];
