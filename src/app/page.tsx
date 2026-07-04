import Image from "next/image";
import { CreditCard, Download, UserPlus } from "lucide-react";

const navItems = [
  { label: "Trang chủ", sub: "HOME", children: ["Giới thiệu", "Máy chủ mới"] },
  { label: "Tải game", sub: "DOWNLOAD", children: ["Tải bản đầy đủ", "Tải bản vá", "Hướng dẫn cài"] },
  { label: "Tin tức", sub: "NEWS", children: ["Tin mới", "Thông báo", "Sự kiện"] },
  { label: "Tư liệu", sub: "DATA", children: ["Tân thủ", "Môn phái", "Cẩm nang"] },
  { label: "Cộng đồng", sub: "COMMUNITY", children: ["Fanpage", "Nhóm cộng đồng", "Sự kiện bang hội"] },
  { label: "Hỗ trợ", sub: "SUPPORT", children: ["Tài khoản", "Nạp thẻ", "Báo lỗi", "Liên hệ CSKH"] },
];

const heroAssets = {
  bg: "/assets/hero/hero-bg.jpg",
  logo: "/assets/hero/tl-logo.png",
  qr: "/assets/hero/qr-latest.png",
  download: "/assets/hero/btn-download.png",
  register: "/assets/hero/btn-register.png",
  topup: "/assets/hero/btn-topup.png",
  play: "/assets/hero/btn-play.png",
  navActive: "/assets/hero/nav-active.png",
  navDivider: "/assets/hero/nav-divider.png",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-zinc-950">
      <Hero />
    </main>
  );
}

function Hero() {
  return (
    <section className="bg-[#050505] text-white" id="top">
      <ChangyouTopBar />

      <div className="relative h-[calc(100svh-58px)] min-h-[700px] overflow-hidden">
        <Image
          alt="Mộ Dung Thế Gia"
          className="object-cover object-[35%_top] md:object-[center_top]"
          fill
          priority
          sizes="100vw"
          src={heroAssets.bg}
          unoptimized
        />

        <div className="absolute inset-x-0 top-0 z-10 h-1.5 bg-[linear-gradient(90deg,#8f3aa5_0_7%,#ef5a23_7%_21%,#f4c92b_21%_48%,#4ba847_48%_79%,#8f3aa5_79%_100%)]" />
        <div className="absolute inset-x-0 top-0 z-10 h-44 bg-gradient-to-b from-black/75 via-black/35 to-transparent" />

        <OfficialNav />
        <HeroButtons />

        <a
          aria-label="Phát video"
          className="absolute left-[clamp(36rem,55vw,66rem)] top-[clamp(15rem,28vh,19rem)] z-20 hidden h-[136px] w-[155px] bg-contain bg-center bg-no-repeat transition hover:brightness-110 lg:block"
          href="#top"
          style={{ backgroundImage: `url(${heroAssets.play})` }}
        >
          <span className="sr-only">Phát video</span>
        </a>
      </div>
    </section>
  );
}

function ChangyouTopBar() {
  const serviceItems = [
    { label: "Đăng ký", icon: UserPlus, color: "bg-sky-500" },
    { label: "Nạp", icon: CreditCard, color: "bg-amber-500" },
    { label: "Tải nhanh", icon: Download, color: "bg-orange-600" },
  ];

  return (
    <div className="relative z-30 h-[58px] border-b border-zinc-200 bg-white text-sm text-zinc-800 shadow-sm">
      <div className="mx-auto flex h-full max-w-[980px] items-center justify-between px-4">
        <a className="flex items-center gap-2" href="#top" aria-label="Changyou">
          <span className="text-4xl font-semibold leading-none text-orange-500">X</span>
          <span className="leading-none">
            <span className="block text-xl font-semibold tracking-wide">Changyou</span>
            <span className="block text-[10px] uppercase tracking-wide text-zinc-500">changyou</span>
          </span>
        </a>

        <div className="hidden h-full items-center md:flex">
          {serviceItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                className="flex h-full items-center gap-2 border-l border-zinc-200 px-4 transition hover:bg-zinc-50"
                href="#top"
                key={item.label}
              >
                <span className={`grid size-6 place-items-center rounded-full text-white ${item.color}`}>
                  <Icon aria-hidden="true" size={14} />
                </span>
                {item.label}
              </a>
            );
          })}
          <a className="flex h-full items-center border-l border-zinc-200 px-5 hover:bg-zinc-50" href="#top">
            CSKH
          </a>
          <a className="flex h-full items-center border-x border-zinc-200 px-5 hover:bg-zinc-50" href="#top">
            Dịch vụ
          </a>
        </div>
      </div>
    </div>
  );
}

function OfficialNav() {
  return (
    <nav className="group/nav absolute inset-x-0 top-1.5 z-20 hidden h-[260px] lg:block" aria-label="Main">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[250px] bg-gradient-to-b from-black/75 via-black/45 to-transparent opacity-0 transition duration-300 group-hover/nav:opacity-100 group-focus-within/nav:opacity-100" />

      <div className="relative mx-auto h-full max-w-[1420px]">
        <a className="absolute left-[64px] top-3 block h-[79px] w-[112px]" href="#top" aria-label="Thiên Long Bát Bộ">
          <Image alt="Thiên Long Bát Bộ" height={79} src={heroAssets.logo} unoptimized width={112} />
        </a>

        <ul className="flex h-[94px] items-center justify-center pl-40">
          {navItems.map((item, index) => (
            <li className="relative h-full w-[185px]" key={item.label}>
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-[29px] w-[5px] -translate-y-1/2 bg-no-repeat opacity-70"
                  style={{ backgroundImage: `url(${heroAssets.navDivider})` }}
                />
              ) : null}
              <a className="group/item relative flex h-full flex-col items-center justify-center" href="#top">
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[123px] w-[178px] -translate-x-1/2 -translate-y-[52%] bg-contain bg-center bg-no-repeat opacity-0 transition group-hover/item:opacity-100"
                  style={{ backgroundImage: `url(${heroAssets.navActive})` }}
                />
                <span className="relative z-10 text-[22px] font-semibold text-white drop-shadow group-hover/item:text-[#f1dba1]">
                  {item.label}
                </span>
                <span className="relative z-10 mt-1 text-[10px] uppercase tracking-[0.22em] text-white/25">
                  {item.sub}
                </span>
              </a>

              <div className="pointer-events-none absolute left-1/2 top-[84px] z-20 grid w-[185px] -translate-x-1/2 -translate-y-1 gap-2 text-center opacity-0 transition duration-300 group-hover/nav:pointer-events-auto group-hover/nav:translate-y-0 group-hover/nav:opacity-100 group-focus-within/nav:pointer-events-auto group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100">
                {item.children.map((child) => (
                  <a
                    className="text-[15px] font-semibold leading-6 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)] transition hover:text-[#f1dba1]"
                    href="#top"
                    key={child}
                  >
                    {child}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function HeroButtons() {
  return (
    <div className="absolute bottom-[clamp(1.75rem,8vh,5.5rem)] left-[clamp(1rem,15.5vw,18.75rem)] z-20 flex scale-[0.58] origin-bottom-left flex-col gap-3 sm:scale-[0.78] lg:scale-100">
      <div className="flex items-end">
        <a className="flex shadow-[0_0_16px_rgba(79,39,24,0.28)]" href="#top" aria-label="Tin mới">
          <span className="flex h-[132px] w-[34px] items-center justify-center bg-[#bb8922] text-[15px] font-semibold text-white [writing-mode:vertical-lr]">
            Tin mới
          </span>
          <Image alt="QR tin mới" height={132} src={heroAssets.qr} unoptimized width={132} />
        </a>

        <a
          aria-label="Tải game"
          className="ml-3 block h-[132px] w-[278px] bg-contain bg-center bg-no-repeat shadow-[0_0_16px_rgba(79,39,24,0.28)] transition hover:brightness-110"
          href="#top"
          style={{ backgroundImage: `url(${heroAssets.download})` }}
        />

        <div className="ml-3 flex h-[132px] flex-col justify-between">
          <a
            aria-label="Đăng ký"
            className="block h-[60px] w-[157px] bg-contain bg-center bg-no-repeat shadow-[0_0_16px_rgba(79,39,24,0.28)] transition hover:brightness-110"
            href="#top"
            style={{ backgroundImage: `url(${heroAssets.register})` }}
          />
          <a
            aria-label="Nạp"
            className="block h-[60px] w-[157px] bg-contain bg-center bg-no-repeat shadow-[0_0_16px_rgba(79,39,24,0.28)] transition hover:brightness-110"
            href="#top"
            style={{ backgroundImage: `url(${heroAssets.topup})` }}
          />
        </div>
      </div>
    </div>
  );
}
