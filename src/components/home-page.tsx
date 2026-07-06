"use client";

import { SiteNav } from "@/components/site-nav";
import { useFullpageSlides } from "@/hooks/use-fullpage-slides";
import { HeroPage } from "@/components/pages/hero-page";
import { NewsPage } from "@/components/pages/news-page";
import type { HomeData } from "@/types/home";

type HomePageProps = {
  data: HomeData;
};

export function HomePage({ data }: HomePageProps) {
  const { activeSlide, handlers, isFullpage, slideTo } = useFullpageSlides(data.slideIds);

  return (
    <main
      className="min-h-screen bg-[#050505] text-zinc-950 lg:fixed lg:inset-0 lg:h-svh lg:overflow-hidden"
      onTouchEnd={handlers.onTouchEnd}
      onTouchStart={handlers.onTouchStart}
      onWheel={handlers.onWheel}
    >
      <SiteNav activeSlide={activeSlide} assets={data.hero.assets} items={data.navItems} onNavigate={slideTo} />

      <div
        className="lg:h-svh lg:transition-transform lg:duration-500 lg:ease-[cubic-bezier(0.22,0.61,0.36,1)]"
        style={isFullpage ? { transform: `translate3d(0, -${activeSlide * 100}svh, 0)` } : undefined}
      >
        <HeroPage data={data.hero} topServiceItems={data.topServiceItems} />
        <NewsPage data={data.news} />
      </div>
    </main>
  );
}
