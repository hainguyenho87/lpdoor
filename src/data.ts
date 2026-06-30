import { Flame, Bug, Droplet, Shield, Clock, ThumbsUp } from 'lucide-react';

// ==========================================
// CẤU HÌNH THÔNG TIN DOANH NGHIỆP
// Chỉnh sửa thông tin tại đây sẽ tự động cập nhật toàn bộ website
// ==========================================
export const siteInfo = {
  name: "Lâm Phương Door",
  showroom: "4 Võ Văn Dũng, Hương Trà, Huế",
  hotline: "0966.785.754",
  phoneRaw: "0966785754", // Dùng cho link bấm gọi
  zalo: "https://zalo.me/0966785754",
  email: "cuatheplamphuong1980@gmail.com",
  socials: {
    facebook: "https://www.facebook.com/lamphuongdoor",
    youtube: "https://www.youtube.com/@lamphuongdoor",
    shopee: "https://shopee.vn/lamphuongshop80",
    maps: "https://maps.app.goo.gl/QcoF4fQd9zZHMCPh6"
  }
};

// ==========================================
// CẤU HÌNH MENU NAV
// ==========================================
export const navLinks = [
  { name: 'Trang chủ', href: '/' },
  { name: 'Giới thiệu', href: '/gioi-thieu' },
  { name: 'Mẫu cửa', href: '/mau-cua' },
  { name: 'Kiến thức cửa', href: '/kien-thuc' },
];

// ==========================================
// CẤU HÌNH DANH SÁCH SẢN PHẨM
// Thêm, sửa, xóa sản phẩm tại đây. Đổi tên file ảnh tương ứng và upload vào thư mục /public/images/
// ==========================================
export const productsData = [
  {
    id: 1,
    name: 'Cửa Thép Vân Gỗ 4 Cánh',
    category: 'Cửa Chính Đại Sảnh',
    image: '/images/4 canh/32Catalogue STEEL DOOR_24.03.2026 Image[15].jpg',
    description: 'Đẳng cấp, hoành tráng. Chuẩn kích thước cửa chính 4 cánh phong thủy.',
    seoKeyword: 'kích thước cửa chính 4 cánh',
  },
  {
    id: 2,
    name: 'Cửa Thép Vân Gỗ 2 Cánh Đều',
    category: 'Cửa Chính',
    image: '/images/2 Canh deu/11Catalogue STEEL DOOR_24.03.2026 Image[9].jpg',
    description: 'Cân đối, bề thế, mang lại phong thủy tốt. Kích thước cửa chính 2 cánh chuẩn.',
    seoKeyword: 'kích thước cửa chính 2 cánh',
  },
  {
    id: 3,
    name: 'Cửa Thép Vân Gỗ 1 Cánh',
    category: 'Cửa Phòng Ngủ',
    image: '/images/1 Cánh Đơn/6Catalogue STEEL DOOR_24.03.2026 Image[7].jpg',
    description: 'Thiết kế nhỏ gọn, tinh tế. Hỗ trợ tư vấn kích thước cửa phòng ngủ phong thủy.',
    seoKeyword: 'kích thước cửa phòng ngủ',
  },
  {
    id: 4,
    name: 'Cửa Sổ Thép Vân Gỗ 2 Cánh',
    category: 'Cửa Sổ',
    image: '/images/cua so/12Catalogue STEEL DOOR_24.03.2026 Image[23].jpg',
    description: 'Bền đẹp, đón nắng đón gió an toàn. Chuẩn kích thước cửa sổ 2 cánh.',
    seoKeyword: 'kích thước cửa sổ 2 cánh',
  },
];

// ==========================================
// CẤU HÌNH BÀI VIẾT TƯ VẤN SEO
// ==========================================
export const articlesData = [
  {
    id: 1,
    title: 'Tư vấn Kích Thước Cửa Chính chuẩn phong thủy',
    excerpt: 'Lựa chọn kích thước cửa chính 4 cánh, 2 cánh, 1 cánh như thế nào để đón tài lộc, bình an cho gia chủ...',
    image: '/images/4 canh cao cap/38Catalogue STEEL DOOR_24.03.2026 Image[16].jpg',
    date: '15/05/2024'
  },
  {
    id: 2,
    title: 'Vì sao Cửa Thép Vân Gỗ đang là xu hướng tại Huế, Quảng Trị, Hà Tĩnh?',
    excerpt: 'Khí hậu miền Trung khắc nghiệt khiến các loại cửa gỗ truyền thống dễ cong vênh. Cửa thép vân gỗ chính là giải pháp hoàn hảo...',
    image: '/images/cua classic/11Catalogue STEEL DOOR_24.03.2026 Image[19].jpg',
    date: '20/05/2024'
  },
  {
    id: 3,
    title: 'Phân biệt cửa thép vân gỗ và các loại cửa truyền thống',
    excerpt: 'So sánh ưu nhược điểm giữa cửa thép vân gỗ và cửa gỗ tự nhiên. Lựa chọn nào tối ưu cho mặt tiền ngôi nhà của bạn...',
    image: '/images/2 canh lech/14Catalogue STEEL DOOR_24.03.2026 Image[10].jpg',
    date: '25/05/2024'
  }
];
