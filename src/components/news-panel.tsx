"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import type { NewsAssets, NewsItem } from "@/types/home";

type NewsPanelProps = {
  assets: Pick<NewsAssets, "complexTitle" | "tabSprite">;
  items: NewsItem[];
  showMore?: boolean;
  tabs: string[];
  wideTitle?: boolean;
};

export function NewsPanel({ assets, items, showMore = false, tabs, wideTitle = false }: NewsPanelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const visualActiveIndex = hoveredIndex ?? activeIndex;

  return (
    <section>
      <div className="flex h-[63px] items-start border-b-2 border-[#8da9bb]/20" onMouseLeave={() => setHoveredIndex(null)}>
        <div aria-label="Danh mục tin tức" className="flex h-[63px] items-start gap-[18px]" role="tablist">
          {tabs.map((tab, index) => {
            const selected = index === activeIndex;
            const active = index === visualActiveIndex;
            const frameStyle: CSSProperties = wideTitle
              ? { backgroundImage: `url(${assets.complexTitle})`, backgroundSize: "100% 100%" }
              : { backgroundImage: `url(${assets.tabSprite})`, backgroundPosition: "left top" };

            return (
              <button
                aria-selected={selected}
                className={`relative flex cursor-pointer justify-center whitespace-nowrap text-center font-semibold transition-all duration-300 ease-out focus-visible:outline-none ${
                  active
                    ? wideTitle
                      ? "h-[52px] w-[183px] text-white"
                      : "h-[63px] w-[110px] text-white"
                    : "h-[63px] w-[110px] text-[#272b2e] hover:text-[#0d5a7a]"
                }`}
                key={tab}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => setActiveIndex(index)}
                onFocus={() => setHoveredIndex(index)}
                onMouseEnter={() => setHoveredIndex(index)}
                role="tab"
                type="button"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 top-0 bg-no-repeat transition-all duration-300 ease-out ${
                    wideTitle ? "h-[52px] w-[183px]" : "h-[63px] w-[110px]"
                  } ${active ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
                  style={frameStyle}
                />
                <span
                  className={
                    active
                      ? `relative z-10 bg-gradient-to-b from-[#fffef4] via-[#fff8c7] to-[#fff5af] bg-clip-text leading-[46px] text-transparent transition-all duration-300 ease-out ${
                          !wideTitle && tab.length > 7 ? "text-[22px]" : "text-[24px]"
                        }`
                      : "relative z-10 text-[24px] leading-[66px] transition-all duration-300 ease-out"
                  }
                >
                  {tab}
                </span>
              </button>
            );
          })}
        </div>

        {showMore ? (
          <a
            className="ml-auto mr-0 flex h-[63px] cursor-pointer items-center text-[26px] font-semibold leading-[66px] text-[#7f94a5]/50 transition-colors duration-300 ease-out hover:text-[#7f94a5]/80"
            href="#news"
          >
            Xem thêm
            <span
              aria-hidden="true"
              className="ml-2 h-[26px] w-[26px] bg-no-repeat"
              style={{ backgroundImage: `url(${assets.tabSprite})`, backgroundPosition: "left -75px" }}
            />
          </a>
        ) : null}
      </div>

      <div className="grid gap-0 px-3 pt-2">
        {items.map((item) => (
          <a
            className="flex h-14 items-center border-b border-white/25 text-[19px] transition hover:text-[#c53e09]"
            href="#news"
            key={item.title}
          >
            <span className="shrink-0 text-[#a47513]">[{item.tag}]</span>
            <span className={`ml-2 min-w-0 flex-1 truncate ${item.important ? "text-red-600" : ""}`}>{item.title}</span>
            <span className="ml-4 shrink-0 text-lg text-[#34414a]/70">{item.date}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
