import Image from "next/image";
import type { NewsAssets, NewsData, NewsItem, PromoCardData, QuickRailButton } from "@/types/home";

type NewsPageProps = {
  data: NewsData;
};

export function NewsPage({ data }: NewsPageProps) {
  const { assets } = data;

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#edf7f6] text-[#223039]" id="news">
      <Image
        alt="Nền tin tức thủy mặc"
        className="object-cover object-center"
        fill
        sizes="100vw"
        src={assets.bg}
        unoptimized
      />
      <div className="absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black/85 via-black/35 to-transparent" />

      <QuickRail assets={assets} buttons={data.quickRailButtons} icons={data.quickRailIcons} />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1426px] flex-col px-4 pb-12 pt-8 lg:px-0 lg:pt-[112px]">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,976px)_430px]">
          <a
            aria-label="Thanh phong nhập hạ"
            className="group relative block aspect-[976/444] overflow-hidden bg-white/25 shadow-[0_10px_35px_rgba(57,89,104,0.18)]"
            href="#news"
          >
            <Image
              alt="Thanh phong nhập hạ"
              className="object-cover transition duration-500 group-hover:scale-[1.02]"
              fill
              sizes="(min-width: 1024px) 976px, 100vw"
              src={assets.main}
              unoptimized
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] bg-[length:100%_100%] bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${assets.slideFrame})` }}
            />
          </a>

          <div className="grid gap-3">
            {data.promos.map((promo) => (
              <PromoCard key={promo.title} promo={promo} />
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="mt-4 flex justify-center gap-6">
          <span className="size-3 rotate-45 border border-[#adc4c6]" />
          <span className="size-3 rotate-45 border border-[#c57d25] bg-[#c57d25]/35" />
          <span className="size-3 rotate-45 border border-[#adc4c6]" />
        </div>

        <div className="mt-4 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {data.panels.map((panel) => (
            <NewsPanel
              assets={assets}
              items={panel.items}
              key={panel.tabs.join("-")}
              showMore={panel.showMore}
              tabs={panel.tabs}
              wideTitle={panel.wideTitle}
            />
          ))}
        </div>

        <div aria-hidden="true" className="mx-auto mt-8 flex w-64 items-center justify-center gap-4 opacity-70">
          <span className="h-px flex-1 bg-[#6d98ac]" />
          <span className="relative size-6 rotate-45 border-2 border-[#6d98ac]">
            <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 bg-[#6d98ac]" />
          </span>
          <span className="h-px flex-1 bg-[#6d98ac]" />
        </div>
      </div>
    </section>
  );
}

function PromoCard({ promo }: { promo: PromoCardData }) {
  return (
    <a
      aria-label={promo.title}
      className={`group relative block overflow-hidden border border-white/65 bg-white/30 shadow-[0_8px_24px_rgba(57,89,104,0.16)] ${
        promo.compact ? "aspect-[430/138]" : "aspect-[430/294]"
      }`}
      href="#news"
    >
      <Image
        alt={promo.title}
        className="object-cover transition duration-500 group-hover:scale-[1.03]"
        fill
        sizes="(min-width: 1024px) 430px, 100vw"
        src={promo.image}
        unoptimized
      />
      <span className="absolute left-0 top-0 bg-[#f5dfa3]/95 px-3 py-1.5 text-lg text-[#3d2504] shadow">
        {promo.label}
      </span>
    </a>
  );
}

function NewsPanel({
  assets,
  items,
  showMore = false,
  tabs,
  wideTitle = false,
}: {
  assets: Pick<NewsAssets, "complexTitle" | "tabSprite">;
  items: NewsItem[];
  showMore?: boolean;
  tabs: string[];
  wideTitle?: boolean;
}) {
  return (
    <section>
      <div className="flex h-[63px] items-start border-b-2 border-[#8da9bb]/20">
        {tabs.map((tab, index) => {
          const activeStyle =
            index === 0
              ? wideTitle
                ? { backgroundImage: `url(${assets.complexTitle})`, backgroundSize: "100% 100%" }
                : { backgroundImage: `url(${assets.tabSprite})`, backgroundPosition: "left top" }
              : undefined;

          return (
            <a
              className={`relative flex items-center justify-center whitespace-nowrap text-[25px] font-semibold transition ${
                index === 0
                  ? wideTitle
                    ? "h-[52px] w-[183px] text-white"
                    : "h-[63px] w-[110px] bg-no-repeat text-white"
                  : "h-[63px] w-[124px] text-[#1f2629] hover:text-[#0d5a7a]"
              }`}
              href="#news"
              key={tab}
              style={activeStyle}
            >
              <span>{tab}</span>
            </a>
          );
        })}

        {showMore ? (
          <a className="ml-auto flex h-[52px] items-center gap-2 pr-2 text-[24px] font-semibold text-[#7f94a5]/70" href="#news">
            Xem thêm
            <span className="grid size-6 place-items-center rounded-full border border-[#7f94a5] text-base">+</span>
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

function QuickRail({
  assets,
  buttons,
  icons,
}: {
  assets: Pick<NewsAssets, "railBg">;
  buttons: QuickRailButton[];
  icons: string[];
}) {
  const iconMargins = ["mb-4", "mb-5", "mb-[22px]", "mb-[15px]", "mb-5", ""];

  return (
    <aside
      className="absolute right-[clamp(24px,calc(50vw-856px),104px)] top-[125px] z-20 hidden w-[49px] bg-[length:11px_auto] bg-top bg-repeat-y 2xl:block"
      style={{ backgroundImage: `url(${assets.railBg})` }}
    >
      <div className="flex h-[422px] flex-col items-center pt-[45px]">
        {icons.map((src, index) => (
          <a
            aria-label={`Liên kết ${index + 1}`}
            className={`block h-9 w-[37px] bg-contain bg-center bg-no-repeat opacity-80 transition hover:opacity-100 ${iconMargins[index]}`}
            href="#news"
            key={src}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>

      <div className="flex flex-col items-center">
        {buttons.map((item) => (
          <a
            aria-label={item.label}
            className={`block bg-contain bg-center bg-no-repeat opacity-80 transition hover:opacity-100 ${item.marginClass}`}
            href="#news"
            key={item.src}
            style={{ backgroundImage: `url(${item.src})`, height: item.height, width: item.width }}
          />
        ))}
      </div>
    </aside>
  );
}
