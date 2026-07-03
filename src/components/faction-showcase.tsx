"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

type Faction = {
  name: string;
  role: string;
  weapon: string;
  skills: string;
  description: string;
  image: string;
};

type FactionShowcaseProps = {
  factions: Faction[];
};

export function FactionShowcase({ factions }: FactionShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFaction = factions[activeIndex] ?? factions[0];

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + factions.length) % factions.length);
  };

  if (!activeFaction) {
    return null;
  }

  return (
    <section className="overflow-hidden bg-[#12100d] text-white" id="factions">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-20">
        <div className="flex min-h-[520px] flex-col justify-between border border-white/10 bg-black/20 p-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-amber-300">
              Môn phái
            </p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">{activeFaction.name}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-300">
              {activeFaction.description}
            </p>
          </div>

          <div className="mt-8 grid gap-3 text-sm text-zinc-200">
            <InfoRow label="Định vị" value={activeFaction.role} />
            <InfoRow label="Vũ khí" value={activeFaction.weapon} />
            <InfoRow label="Tuyệt học" value={activeFaction.skills} />
          </div>

          <div className="mt-8 flex items-center gap-2">
            <button
              aria-label="Môn phái trước"
              className="grid size-11 place-items-center border border-white/20 text-white transition hover:border-amber-300 hover:text-amber-300"
              onClick={() => move(-1)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" size={20} />
            </button>
            <button
              aria-label="Môn phái sau"
              className="grid size-11 place-items-center border border-white/20 text-white transition hover:border-amber-300 hover:text-amber-300"
              onClick={() => move(1)}
              type="button"
            >
              <ChevronRight aria-hidden="true" size={20} />
            </button>
            <div className="ml-3 font-mono text-sm text-zinc-400">
              {String(activeIndex + 1).padStart(2, "0")} / {String(factions.length).padStart(2, "0")}
            </div>
          </div>
        </div>

        <div className="relative min-h-[520px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0)_48%,rgba(0,0,0,0.24))]">
          <Image
            alt={activeFaction.name}
            className="object-contain object-bottom px-2 pt-4"
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            src={activeFaction.image}
            unoptimized
          />
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:col-span-2">
          {factions.map((faction, index) => (
            <button
              aria-pressed={index === activeIndex}
              className={`h-12 border px-3 text-sm font-semibold transition ${
                index === activeIndex
                  ? "border-amber-300 bg-amber-300 text-zinc-950"
                  : "border-white/15 bg-white/5 text-zinc-300 hover:border-white/40 hover:text-white"
              }`}
              key={faction.name}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              {faction.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[5rem_1fr] gap-3 border-b border-white/10 pb-3">
      <span className="text-zinc-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
