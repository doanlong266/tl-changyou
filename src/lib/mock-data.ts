import type { HomeData } from "@/types/home";

export const homeData = {
  slideIds: ["top", "news"],
  navItems: [
    { label: "Trang chủ", sub: "HOME", children: ["Giới thiệu", "Máy chủ mới"], href: "#top", slide: 0 },
    { label: "Tải game", sub: "DOWNLOAD", children: ["Tải bản đầy đủ", "Tải bản vá", "Hướng dẫn cài"] },
    { label: "Tin tức", sub: "NEWS", children: ["Tin mới", "Thông báo", "Sự kiện"], href: "#news", slide: 1 },
    { label: "Tư liệu", sub: "DATA", children: ["Tân thủ", "Môn phái", "Cẩm nang"] },
    { label: "Cộng đồng", sub: "COMMUNITY", children: ["Fanpage", "Nhóm cộng đồng", "Sự kiện bang hội"] },
    { label: "Hỗ trợ", sub: "SUPPORT", children: ["Tài khoản", "Nạp thẻ", "Báo lỗi", "Liên hệ CSKH"] },
  ],
  topServiceItems: [
    { label: "Đăng ký", icon: "user-plus", colorClass: "bg-sky-500" },
    { label: "Nạp", icon: "credit-card", colorClass: "bg-amber-500" },
    { label: "Tải nhanh", icon: "download", colorClass: "bg-orange-600" },
  ],
  hero: {
    assets: {
      bg: "/assets/hero/hero-bg.jpg",
      logo: "/assets/hero/tl-logo.png",
      qr: "/assets/hero/qr-latest.png",
      download: "/assets/hero/btn-download.png",
      register: "/assets/hero/btn-register.png",
      topup: "/assets/hero/btn-topup.png",
      play: "/assets/hero/btn-play.png",
      navActive: "/assets/hero/nav-active.png",
      navDivider: "/assets/hero/nav-divider.png",
    },
  },
  news: {
    assets: {
      bg: "/assets/home-news/bg.jpg",
      main: "/assets/home-news/banner-main.jpg",
      sideTop: "/assets/home-news/banner-side-top.jpg",
      sideBottom: "/assets/home-news/banner-side-bottom.jpg",
      slideDot: "/assets/home-news/slide-dot.png",
      slideDotActive: "/assets/home-news/slide-dot-active.png",
      slideFrame: "/assets/home-news/slide-frame.png",
      complexTitle: "/assets/home-news/complex-title.png",
      tabSprite: "/assets/home-news/tab-sprite.png",
      railBg: "/assets/home-news/rail-bg.png",
    },
    promos: [
      {
        image: "/assets/home-news/banner-side-top.jpg",
        label: "Máy chủ mới",
        title: "Tăng tốc trưởng thành",
      },
      {
        image: "/assets/home-news/banner-side-bottom.jpg",
        label: "Tư liệu hot",
        title: "Bảo điển dưỡng thành",
        compact: true,
      },
    ],
    panels: [
      {
        tabs: ["Tin ghim"],
        wideTitle: true,
        items: [
          {
            tag: "Tin",
            title: "Phong vân đã tới, chờ bạn cùng hóa long! Sự kiện liên động chính thức mở",
            date: "26-04-17",
          },
          {
            tag: "Thông báo",
            title: "Bảo trì toàn máy chủ và cập nhật hoạt động mùa hè",
            date: "26-07-01",
            important: true,
          },
          {
            tag: "Thông báo",
            title: "Đã sửa lỗi tọa độ NPC hoạt động chợ hè",
            date: "26-06-26",
            important: true,
          },
        ],
      },
      {
        tabs: ["Tin tức", "Thông báo", "Media", "Sự kiện"],
        showMore: true,
        items: [
          {
            tag: "Tin",
            title: "Tân Mộ Dung chính thức trở lại giang hồ, bản hoài niệm cập nhật hôm nay",
            date: "26-03-27",
          },
          {
            tag: "Tin",
            title: "Thú vị bách thú lục sắp ra mắt, ngoại quan trân thú tùy tâm phối",
            date: "26-06-23",
          },
          {
            tag: "Tin",
            title: "Phúc lợi Đoan Ngọ phát tặng, chạm tay nhận sắc núi Thanh Dương",
            date: "26-06-23",
          },
        ],
      },
    ],
    quickRailIcons: [
      "/assets/home-news/rail-icon-1.png",
      "/assets/home-news/rail-icon-2.png",
      "/assets/home-news/rail-icon-3.png",
      "/assets/home-news/rail-icon-4.png",
      "/assets/home-news/rail-icon-5.png",
      "/assets/home-news/rail-icon-6.png",
    ],
    quickRailButtons: [
      { label: "Tân thủ", src: "/assets/home-news/rail-newbie.png", width: 49, height: 50, marginClass: "mb-[13px]" },
      { label: "Xếp hạng", src: "/assets/home-news/rail-rank.png", width: 49, height: 50, marginClass: "mb-[11px]" },
      { label: "Tài khoản", src: "/assets/home-news/rail-account.png", width: 49, height: 90, marginClass: "mb-[11px]" },
      { label: "Bảo mật thẻ", src: "/assets/home-news/rail-card.png", width: 49, height: 69, marginClass: "" },
    ],
  },
} satisfies HomeData;
