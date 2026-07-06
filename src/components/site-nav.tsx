import Image from "next/image";
import type { HeroAssets, NavItem, SlideNavigate } from "@/types/home";

type SiteNavProps = {
  activeSlide: number;
  assets: Pick<HeroAssets, "logo" | "navActive" | "navDivider">;
  items: NavItem[];
  onNavigate: SlideNavigate;
};

export function SiteNav({ activeSlide, assets, items, onNavigate }: SiteNavProps) {
  return (
    <nav
      aria-label="Main"
      className={`group/nav fixed inset-x-0 z-40 hidden h-[260px] transition-[top] duration-500 lg:block ${
        activeSlide === 0 ? "top-[58px]" : "top-0"
      }`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[250px] bg-gradient-to-b from-black/75 via-black/45 to-transparent opacity-0 transition duration-300 group-hover/nav:opacity-100 group-focus-within/nav:opacity-100" />

      <div className="relative mx-auto h-full max-w-[1420px]">
        <a
          aria-label="Thiên Long Bát Bộ"
          className="absolute left-[64px] top-3 block h-[79px] w-[112px]"
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            onNavigate(0);
          }}
        >
          <Image alt="Thiên Long Bát Bộ" height={79} src={assets.logo} unoptimized width={112} />
        </a>

        <ul className="flex h-[94px] items-center justify-center pl-40">
          {items.map((item, index) => (
            <li className="relative h-full w-[185px]" key={item.label}>
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-[29px] w-[5px] -translate-y-1/2 bg-no-repeat opacity-70"
                  style={{ backgroundImage: `url(${assets.navDivider})` }}
                />
              ) : null}

              <a
                className="group/item relative flex h-full flex-col items-center justify-center"
                href={item.href ?? "#top"}
                onClick={(event) => {
                  if (typeof item.slide !== "number") {
                    return;
                  }

                  event.preventDefault();
                  onNavigate(item.slide);
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[123px] w-[178px] -translate-x-1/2 -translate-y-[52%] bg-contain bg-center bg-no-repeat opacity-0 transition group-hover/item:opacity-100"
                  style={{ backgroundImage: `url(${assets.navActive})` }}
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
