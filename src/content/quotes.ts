import type { ServiceSlug } from "./services";

// Bộ câu hỏi báo giá riêng cho từng dịch vụ (trang /bao-gia). BẢN NHÁP: studio duyệt và sửa câu hỏi cho đúng cách báo giá thực tế.
// Không đưa giá ở đây (giá nhập trong admin: Bảng giá).

export type QuoteField = {
  name: string;
  label: string;
  kind: "select" | "text" | "area";
  options?: string[];
  placeholder?: string;
};

export const quoteFields: Record<ServiceSlug, QuoteField[]> = {
  "quay-chup-doanh-nghiep": [
    { name: "loai", label: "Bạn cần gì", kind: "select", options: ["Clip giới thiệu doanh nghiệp", "TVC, video quảng cáo", "Ảnh profile doanh nghiệp", "Phóng sự tiến độ dự án", "Chưa rõ, cần tư vấn"] },
    { name: "thoi-luong", label: "Thời lượng clip mong muốn", kind: "select", options: ["Dưới 1 phút", "1 đến 3 phút", "Trên 3 phút", "Chưa rõ"] },
    { name: "dia-diem", label: "Địa điểm quay chụp", kind: "text", placeholder: "Nhà máy, văn phòng, công trình, khu vực" },
    { name: "kenh", label: "Kênh phát hành", kind: "text", placeholder: "Website, Facebook, hội chợ, đối tác" },
    { name: "han", label: "Cần hoàn thành trước ngày", kind: "text", placeholder: "Ví dụ: 30/01" },
  ],
  "chup-anh-san-pham-fnb": [
    { name: "hinh-thuc", label: "Hình thức", kind: "select", options: ["Chụp ảnh", "Quay clip", "Cả ảnh và clip"] },
    { name: "so-luong", label: "Số sản phẩm hoặc món", kind: "text", placeholder: "Ví dụ: 12 món, 5 sản phẩm" },
    { name: "dia-diem", label: "Địa điểm", kind: "select", options: ["Tại studio", "Tại cơ sở của bạn", "Chưa rõ"] },
    { name: "muc-dich", label: "Dùng cho", kind: "text", placeholder: "Menu, website, mạng xã hội, sàn thương mại điện tử" },
    { name: "han", label: "Cần hoàn thành trước ngày", kind: "text", placeholder: "Ví dụ: 30/01" },
  ],
  "quay-chup-su-kien": [
    { name: "loai", label: "Loại sự kiện", kind: "select", options: ["Khai trương", "Roadshow", "Hội nghị, hội thảo", "Tiệc, lễ kỷ niệm", "Khác"] },
    { name: "ngay", label: "Ngày giờ", kind: "text", placeholder: "Ví dụ: 20/02, 18:00 đến 22:00" },
    { name: "dia-diem", label: "Địa điểm", kind: "text", placeholder: "Tên nơi tổ chức, quận" },
    { name: "nhu-cau", label: "Bạn cần", kind: "select", options: ["Chụp ảnh", "Quay clip tổng hợp", "Cả ảnh và clip", "Chưa rõ, cần tư vấn"] },
    { name: "quy-mo", label: "Quy mô", kind: "text", placeholder: "Số khách dự kiến, số hạng mục" },
  ],
  "music-video": [
    { name: "the-loai", label: "Thể loại nhạc", kind: "text", placeholder: "Ví dụ: hip hop, ballad, indie" },
    { name: "bai-hat", label: "Bài hát", kind: "select", options: ["Đã có bản hoàn chỉnh", "Đang thu", "Chưa có"] },
    { name: "y-tuong", label: "Ý tưởng hình ảnh", kind: "select", options: ["Đã có kịch bản", "Có ý tưởng sơ bộ", "Cần studio lên concept"] },
    { name: "dia-diem", label: "Bối cảnh dự kiến", kind: "text", placeholder: "Studio, ngoại cảnh, địa điểm cụ thể" },
    { name: "ngan-sach", label: "Ngân sách dự kiến", kind: "text", placeholder: "Có thể để trống" },
    { name: "link", label: "Link nghe thử", kind: "text", placeholder: "YouTube, SoundCloud, Drive" },
  ],
};
