import { CreditCard, Download, UserPlus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TopServiceIcon, TopServiceItem } from "@/types/home";

const iconMap: Record<TopServiceIcon, LucideIcon> = {
  "credit-card": CreditCard,
  download: Download,
  "user-plus": UserPlus,
};

type ChangyouTopBarProps = {
  items: TopServiceItem[];
};

export function ChangyouTopBar({ items }: ChangyouTopBarProps) {
  return (
    <div className="relative z-30 h-[58px] border-b border-zinc-200 bg-white text-sm text-zinc-800 shadow-sm">
      <div className="mx-auto flex h-full max-w-[980px] items-center justify-between px-4">
        <a aria-label="Changyou" className="flex items-center gap-2" href="#top">
          <span className="text-4xl font-semibold leading-none text-orange-500">X</span>
          <span className="leading-none">
            <span className="block text-xl font-semibold tracking-wide">Changyou</span>
            <span className="block text-[10px] uppercase tracking-wide text-zinc-500">changyou</span>
          </span>
        </a>

        <div className="hidden h-full items-center md:flex">
          {items.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <a
                className="flex h-full items-center gap-2 border-l border-zinc-200 px-4 transition hover:bg-zinc-50"
                href="#top"
                key={item.label}
              >
                <span className={`grid size-6 place-items-center rounded-full text-white ${item.colorClass}`}>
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
