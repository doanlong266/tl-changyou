import Image from "next/image";
import { NewsPanel } from "@/components/news-panel";
import type { NewsAssets, NewsData, PromoCardData, QuickRailButton } from "@/types/home";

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
              <PromoCard assets={assets} key={promo.title} promo={promo} />
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="mt-[18px] flex justify-center gap-[30px]">
          {[assets.slideDot, assets.slideDotActive, assets.slideDot].map((dot, index) => (
            <span
              className="h-[17px] w-[22px] bg-contain bg-center bg-no-repeat"
              key={`${dot}-${index}`}
              style={{ backgroundImage: `url(${dot})` }}
            />
          ))}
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

        <div aria-hidden="true" className="mx-auto mt-7 flex w-[258px] items-center justify-center opacity-75">
          <span className="h-px flex-1 bg-[#6d98ac]/70" />
          <span className="relative mx-5 size-8">
            <span className="absolute left-1/2 top-1/2 size-[21px] -translate-x-1/2 -translate-y-1/2 rotate-45 border-[3px] border-[#6d98ac]" />
            <span className="absolute left-1/2 top-1/2 size-[7px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#6d98ac]" />
            <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-[#6d98ac]" />
            <span className="absolute right-0 top-1/2 h-px w-3 -translate-y-1/2 bg-[#6d98ac]" />
          </span>
          <span className="h-px flex-1 bg-[#6d98ac]/70" />
        </div>
      </div>
    </section>
  );
}

function PromoCard({ assets, promo }: { assets: Pick<NewsAssets, "tabSprite">; promo: PromoCardData }) {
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
      <span
        className="pointer-events-none absolute left-0 top-0 h-[41px] w-[105px] whitespace-nowrap bg-no-repeat text-center text-[18px] leading-[40px] text-[#29241f]"
        style={{ backgroundImage: `url(${assets.tabSprite})`, backgroundPosition: "left -130px" }}
      >
        {promo.label}
      </span>
    </a>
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
