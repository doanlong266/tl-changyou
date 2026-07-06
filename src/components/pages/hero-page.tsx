import Image from "next/image";
import { ChangyouTopBar } from "@/components/changyou-top-bar";
import type { HeroData, TopServiceItem } from "@/types/home";

type HeroPageProps = {
  data: HeroData;
  topServiceItems: TopServiceItem[];
};

export function HeroPage({ data, topServiceItems }: HeroPageProps) {
  const { assets } = data;

  return (
    <section className="bg-[#050505] text-white" id="top">
      <ChangyouTopBar items={topServiceItems} />

      <div className="relative h-[calc(100svh-58px)] min-h-[700px] overflow-hidden">
        <Image
          alt="Mộ Dung Thế Gia"
          className="object-cover object-[35%_top] md:object-[center_top]"
          fill
          priority
          sizes="100vw"
          src={assets.bg}
          unoptimized
        />

        <div className="absolute inset-x-0 top-0 z-10 h-1.5 bg-[linear-gradient(90deg,#8f3aa5_0_7%,#ef5a23_7%_21%,#f4c92b_21%_48%,#4ba847_48%_79%,#8f3aa5_79%_100%)]" />
        <div className="absolute inset-x-0 top-0 z-10 h-44 bg-gradient-to-b from-black/75 via-black/35 to-transparent" />

        <HeroButtons assets={assets} />

        <a
          aria-label="Phát video"
          className="absolute left-[clamp(36rem,55vw,66rem)] top-[clamp(15rem,28vh,19rem)] z-20 hidden h-[136px] w-[155px] bg-contain bg-center bg-no-repeat transition hover:brightness-110 lg:block"
          href="#top"
          style={{ backgroundImage: `url(${assets.play})` }}
        >
          <span className="sr-only">Phát video</span>
        </a>
      </div>
    </section>
  );
}

function HeroButtons({ assets }: { assets: HeroData["assets"] }) {
  return (
    <div className="absolute bottom-[clamp(1.75rem,8vh,5.5rem)] left-[clamp(1rem,15.5vw,18.75rem)] z-20 flex scale-[0.58] origin-bottom-left flex-col gap-3 sm:scale-[0.78] lg:scale-100">
      <div className="flex items-end">
        <a aria-label="Tin mới" className="flex shadow-[0_0_16px_rgba(79,39,24,0.28)]" href="#top">
          <span className="flex h-[132px] w-[34px] items-center justify-center bg-[#bb8922] text-[15px] font-semibold text-white [writing-mode:vertical-lr]">
            Tin mới
          </span>
          <Image alt="QR tin mới" height={132} src={assets.qr} unoptimized width={132} />
        </a>

        <a
          aria-label="Tải game"
          className="ml-3 block h-[132px] w-[278px] bg-contain bg-center bg-no-repeat shadow-[0_0_16px_rgba(79,39,24,0.28)] transition hover:brightness-110"
          href="#top"
          style={{ backgroundImage: `url(${assets.download})` }}
        />

        <div className="ml-3 flex h-[132px] flex-col justify-between">
          <a
            aria-label="Đăng ký"
            className="block h-[60px] w-[157px] bg-contain bg-center bg-no-repeat shadow-[0_0_16px_rgba(79,39,24,0.28)] transition hover:brightness-110"
            href="#top"
            style={{ backgroundImage: `url(${assets.register})` }}
          />
          <a
            aria-label="Nạp"
            className="block h-[60px] w-[157px] bg-contain bg-center bg-no-repeat shadow-[0_0_16px_rgba(79,39,24,0.28)] transition hover:brightness-110"
            href="#top"
            style={{ backgroundImage: `url(${assets.topup})` }}
          />
        </div>
      </div>
    </div>
  );
}
