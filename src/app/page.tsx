import Image from "next/image";
import { CreditCard, Download, UserPlus } from "lucide-react";

const navItems = [
  { label: "官网首页", sub: "HOME", href: "#top" },
  { label: "游戏下载", sub: "DOWNLOAD", href: "#download" },
  { label: "新闻中心", sub: "NEWS", href: "#news" },
  { label: "游戏资料", sub: "DATA", href: "#factions" },
  { label: "玩家社区", sub: "COMMUNITY", href: "#events" },
  { label: "客户服务", sub: "SERVE", href: "#support" },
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
          alt="新慕容世家"
          className="object-cover object-[center_top]"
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
          aria-label="播放视频"
          className="absolute left-[clamp(36rem,55vw,66rem)] top-[clamp(15rem,28vh,19rem)] z-20 hidden h-[136px] w-[155px] bg-contain bg-center bg-no-repeat transition hover:brightness-110 lg:block"
          href="#media"
          style={{ backgroundImage: `url(${heroAssets.play})` }}
        >
          <span className="sr-only">播放视频</span>
        </a>
      </div>
    </section>
  );
}

function ChangyouTopBar() {
  const serviceItems = [
    { label: "注册", icon: UserPlus, color: "bg-sky-500" },
    { label: "充值", icon: CreditCard, color: "bg-amber-500" },
    { label: "畅游+", icon: Download, color: "bg-orange-600" },
  ];

  return (
    <div className="relative z-30 h-[58px] border-b border-zinc-200 bg-white text-sm text-zinc-800 shadow-sm">
      <div className="mx-auto flex h-full max-w-[980px] items-center justify-between px-4">
        <a className="flex items-center gap-2" href="#top" aria-label="Changyou">
          <span className="text-4xl font-semibold leading-none text-orange-500">X</span>
          <span className="leading-none">
            <span className="block text-xl font-semibold tracking-wide">畅游</span>
            <span className="block text-[10px] uppercase tracking-wide text-zinc-500">changyou</span>
          </span>
        </a>

        <div className="hidden h-full items-center md:flex">
          {serviceItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                className="flex h-full items-center gap-2 border-l border-zinc-200 px-4 transition hover:bg-zinc-50"
                href="#download"
                key={item.label}
              >
                <span className={`grid size-6 place-items-center rounded-full text-white ${item.color}`}>
                  <Icon aria-hidden="true" size={14} />
                </span>
                {item.label}
              </a>
            );
          })}
          <a className="flex h-full items-center border-l border-zinc-200 px-5 hover:bg-zinc-50" href="#support">
            客服
          </a>
          <a className="flex h-full items-center border-x border-zinc-200 px-5 hover:bg-zinc-50" href="#support">
            畅游全服务
          </a>
        </div>
      </div>
    </div>
  );
}

function OfficialNav() {
  return (
    <nav className="absolute inset-x-0 top-1.5 z-20 hidden h-[94px] lg:block" aria-label="Main">
      <div className="relative mx-auto h-full max-w-[1420px]">
        <a className="absolute left-[64px] top-3 block h-[79px] w-[112px]" href="#top" aria-label="天龙八部">
          <Image alt="天龙八部" height={79} src={heroAssets.logo} unoptimized width={112} />
        </a>

        <ul className="flex h-full items-center justify-center pl-40">
          {navItems.map((item, index) => (
            <li className="relative h-full w-[185px]" key={item.href}>
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-[29px] w-[5px] -translate-y-1/2 bg-no-repeat opacity-70"
                  style={{ backgroundImage: `url(${heroAssets.navDivider})` }}
                />
              ) : null}
              <a className="group relative flex h-full flex-col items-center justify-center" href={item.href}>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[123px] w-[178px] -translate-x-1/2 -translate-y-[52%] bg-contain bg-center bg-no-repeat opacity-0 transition group-hover:opacity-100"
                  style={{ backgroundImage: `url(${heroAssets.navActive})` }}
                />
                <span className="relative z-10 text-[22px] font-semibold tracking-[0.08em] text-white drop-shadow group-hover:text-[#f1dba1]">
                  {item.label}
                </span>
                <span className="relative z-10 mt-1 text-[10px] uppercase tracking-[0.22em] text-white/25">
                  {item.sub}
                </span>
              </a>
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
        <a className="flex shadow-[0_0_16px_rgba(79,39,24,0.28)]" href="#news" aria-label="最新资讯">
          <span className="flex h-[132px] w-[34px] items-center justify-center bg-[#bb8922] text-lg font-semibold tracking-[0.24em] text-white [writing-mode:vertical-lr]">
            最新资讯
          </span>
          <Image alt="最新资讯 QR" height={132} src={heroAssets.qr} unoptimized width={132} />
        </a>

        <a
          aria-label="下载游戏"
          className="ml-3 block h-[132px] w-[278px] bg-contain bg-center bg-no-repeat shadow-[0_0_16px_rgba(79,39,24,0.28)] transition hover:brightness-110"
          href="#download"
          style={{ backgroundImage: `url(${heroAssets.download})` }}
        />

        <div className="ml-3 flex h-[132px] flex-col justify-between">
          <a
            aria-label="注册"
            className="block h-[60px] w-[157px] bg-contain bg-center bg-no-repeat shadow-[0_0_16px_rgba(79,39,24,0.28)] transition hover:brightness-110"
            href="#register"
            style={{ backgroundImage: `url(${heroAssets.register})` }}
          />
          <a
            aria-label="充值"
            className="block h-[60px] w-[157px] bg-contain bg-center bg-no-repeat shadow-[0_0_16px_rgba(79,39,24,0.28)] transition hover:brightness-110"
            href="#topup"
            style={{ backgroundImage: `url(${heroAssets.topup})` }}
          />
        </div>
      </div>
    </div>
  );
}
