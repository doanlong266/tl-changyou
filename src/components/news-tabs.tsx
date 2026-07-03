"use client";

import { useState } from "react";
import type { NewsGroup } from "@/lib/site-data";

type NewsTabsProps = {
  groups: NewsGroup[];
};

export function NewsTabs({ groups }: NewsTabsProps) {
  const [activeId, setActiveId] = useState(groups[0]?.id ?? "");
  const activeGroup = groups.find((group) => group.id === activeId) ?? groups[0];

  return (
    <section className="border border-black/10 bg-white shadow-[0_20px_60px_rgba(18,20,24,0.08)]">
      <div className="flex flex-wrap items-center justify-between border-b border-black/10 px-4 py-3 sm:px-6">
        <h2 className="text-lg font-semibold text-zinc-950">Tin mới giang hồ</h2>
        <div className="flex gap-1" role="tablist" aria-label="News categories">
          {groups.map((group) => (
            <button
              aria-selected={group.id === activeGroup.id}
              className={`h-9 border px-3 text-sm font-medium transition ${
                group.id === activeGroup.id
                  ? "border-red-800 bg-red-800 text-white"
                  : "border-transparent text-zinc-600 hover:border-zinc-300 hover:text-zinc-950"
              }`}
              key={group.id}
              onClick={() => setActiveId(group.id)}
              role="tab"
              type="button"
            >
              {group.label}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-zinc-100">
        {activeGroup.items.map((item) => (
          <a
            className={`grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-4 transition hover:bg-zinc-50 sm:px-6 ${
              item.featured ? "bg-red-50/70" : ""
            }`}
            href="#news"
            key={`${item.title}-${item.date}`}
          >
            <span
              className={`border px-2 py-1 text-xs font-semibold ${
                item.featured
                  ? "border-red-800 bg-red-800 text-white"
                  : "border-zinc-300 text-zinc-500"
              }`}
            >
              {item.tag}
            </span>
            <span className="min-w-0 truncate text-sm font-medium text-zinc-900 sm:text-base">
              {item.title}
            </span>
            <time className="font-mono text-xs text-zinc-500 sm:text-sm">{item.date}</time>
          </a>
        ))}
      </div>
    </section>
  );
}
