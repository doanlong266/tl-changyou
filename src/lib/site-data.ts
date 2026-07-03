export type NewsGroup = {
  id: string;
  label: string;
  items: {
    tag: string;
    title: string;
    date: string;
    featured?: boolean;
  }[];
};

export const newsGroups: NewsGroup[] = [
  {
    id: "news",
    label: "Tin tức",
    items: [
      {
        tag: "Tin",
        title: "Phong Vân đã tới, cùng hóa rồng trong bản liên động mùa hè",
        date: "17.04.2026",
        featured: true,
      },
      {
        tag: "Tin",
        title: "Tân Mộ Dung chính thức tái xuất giang hồ",
        date: "27.03.2026",
      },
      {
        tag: "Tin",
        title: "Bách Thú Lục mở khóa ngoại hình trân thú mới",
        date: "23.06.2026",
      },
      {
        tag: "Tin",
        title: "Máy chủ tăng trưởng siêu tốc mở trong tháng 6",
        date: "23.06.2026",
      },
    ],
  },
  {
    id: "notice",
    label: "Thông báo",
    items: [
      {
        tag: "Bảo trì",
        title: "Cập nhật toàn máy chủ ngày 02.07",
        date: "01.07.2026",
        featured: true,
      },
      {
        tag: "Sửa lỗi",
        title: "Đã khắc phục vị trí NPC Chợ Hè bất thường",
        date: "26.06.2026",
      },
      {
        tag: "Máy chủ",
        title: "Máy chủ mới Thừa Phong Lăng Vân khai mở",
        date: "25.06.2026",
      },
      {
        tag: "Điều chỉnh",
        title: "Lịch bảo trì 25.06 chuyển sang 26.06",
        date: "24.06.2026",
      },
    ],
  },
  {
    id: "media",
    label: "Media",
    items: [
      {
        tag: "Video",
        title: "Trailer phá cảnh đăng phong",
        date: "20.03.2026",
        featured: true,
      },
      {
        tag: "CG",
        title: "Ác Nhân Cốc: trọn bộ phim ngắn mở môn phái",
        date: "12.12.2025",
      },
      {
        tag: "Ảnh",
        title: "Bộ ngoại trang Phong Vân và thần binh mới",
        date: "29.05.2026",
      },
    ],
  },
  {
    id: "event",
    label: "Sự kiện",
    items: [
      {
        tag: "Giải đấu",
        title: "Kỳ cục tranh phong và địa cung đoạt bảo tái khởi tranh",
        date: "23.06.2026",
        featured: true,
      },
      {
        tag: "Cộng đồng",
        title: "Phúc lợi Đoan Ngọ: điểm danh nhận quà",
        date: "23.06.2026",
      },
      {
        tag: "Thi đấu",
        title: "Tổng kết vòng loại tranh bá toàn cầu",
        date: "24.09.2025",
      },
    ],
  },
];

export const heroStats = [
  { label: "Môn phái", value: "12" },
  { label: "Sự kiện đang mở", value: "08" },
  { label: "Bản cập nhật", value: "07.02" },
];

export const quickActions = [
  { label: "Tải game", href: "#download", tone: "primary" },
  { label: "Đăng ký", href: "#register", tone: "light" },
  { label: "Nạp thẻ", href: "#topup", tone: "dark" },
];

export const activities = [
  {
    title: "Máy chủ mới",
    caption: "Thừa Phong Lăng Vân",
    image: "https://i0.cy.com/tlhj/main/2025/0408/images/page2/slide_gg.jpg",
  },
  {
    title: "Liên động Phong Vân",
    caption: "Ngoại trang và phúc lợi mùa hè",
    image: "https://i0.cy.com/tlhj/main/2025/0408/images/page8/pp_p1.jpg",
  },
  {
    title: "Mộ Dung thế gia",
    caption: "Lưu phái võ đạo hoàn toàn mới",
    image: "https://i0.cy.com/tlhj/main/2025/0408/images/page8/pp_p3.jpg",
  },
];

export const factions = [
  {
    name: "Minh Giáo",
    role: "Vua bộc phát",
    weapon: "Thương, côn",
    skills: "Cửu Dương Thiên Thư, Nộ Hỏa Liên Trảm",
    description: "Áp sát dữ dội, quét ngang giao tranh bằng chuỗi sát thương ngắn.",
    image: "https://i0.cy.com/tlhj/main/2025/0408/images/page3/role1.png",
  },
  {
    name: "Đào Hoa",
    role: "Sát thương duy trì",
    weapon: "Cổ cầm",
    skills: "Lang Hoàn Ngọc Giản, Thị Hoa Lục",
    description: "Phong thái tiêu dao, dùng nhạc và hoa ảnh để giữ nhịp giao chiến.",
    image: "https://i0.cy.com/tlhj/main/2025/0408/images/page3/role2.png",
  },
  {
    name: "Cái Bang",
    role: "Chiến sĩ thân pháp",
    weapon: "Thương, côn",
    skills: "Giáng Long Thập Bát Chưởng, Đả Cẩu Bổng Pháp",
    description: "Linh hoạt, chống chịu tốt và phản công mạnh ở trung tuyến.",
    image: "https://i0.cy.com/tlhj/main/2025/0408/images/page3/role3.png",
  },
  {
    name: "Ác Nhân Cốc",
    role: "Tầm xa bộc phát",
    weapon: "Liêm lạnh",
    skills: "Sinh Tử Do Ngã, Hồn Ly Phách Tán",
    description: "Dùng liêm khí truy kích mục tiêu từ xa và kết liễu cực nhanh.",
    image: "https://i0.cy.com/tlhj/main/2025/0408/images/page3/role4.png",
  },
  {
    name: "Mộ Dung",
    role: "Khống chế mạnh",
    weapon: "Đơn kiếm",
    skills: "Phá Thiên Thức, Đẩu Chuyển Tinh Di",
    description: "Lấy đạo của đối thủ trả lại đối thủ, đẹp mắt và khó lường.",
    image: "https://files2.changyou.com/vc/tlhj/2026/0320/img/role12.png",
  },
];

export const mediaItems = [
  {
    title: "Thiên Long x Phong Vân",
    type: "Trailer",
    image: "https://files2.changyou.com/vc/tlhj/2026/0629/tlhj-fyld-312x194.jpg",
  },
  {
    title: "Huynh đệ trùng tụ",
    type: "Video",
    image: "https://files2.changyou.com/vc/tlhj/2026/0629/tlhj-fyzq-312x194.png",
  },
  {
    title: "Mộ Dung tái xuất",
    type: "PV",
    image: "https://files2.changyou.com/vc/tlhj/2026/0629/tlhj-mrPV1-312x194.jpg",
  },
  {
    title: "Tân lưu phái võ đạo",
    type: "PV",
    image: "https://files2.changyou.com/vc/tlhj/2026/0629/tlhj-mrPV2-312x194.jpg",
  },
];

export const footerColumns = [
  {
    title: "Trang chính",
    links: ["Trang chủ", "Tải game", "Tin tức", "Dữ liệu"],
  },
  {
    title: "Cộng đồng",
    links: ["Diễn đàn", "Sự kiện", "Hướng dẫn", "Thành hội"],
  },
  {
    title: "Hỗ trợ",
    links: ["Tài khoản", "Bảo mật", "Khôi phục", "CSKH"],
  },
];
