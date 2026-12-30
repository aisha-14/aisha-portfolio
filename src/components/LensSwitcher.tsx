"use client";

import { motion } from "framer-motion";
import { Link2 } from "lucide-react";
import { LENS_ORDER, LENSES } from "@/lib/lenses";
import { usePortfolio } from "./PortfolioProvider";

interface LensSwitcherProps {
  layoutIdPrefix?: string;
  showCopyLink?: boolean;
  compact?: boolean;
}

export function LensSwitcher({
  layoutIdPrefix = "lens-pill",
  showCopyLink = true,
  compact = false,
}: LensSwitcherProps) {
  const { lens, setLens, copyTailoredLink } = usePortfolio();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8E8E9A] mr-0.5">
        View:
      </span>
      <div
        className="inline-flex max-w-full flex-nowrap items-center gap-0.5 sm:gap-1 overflow-x-auto rounded-full border border-[#E9E9EE] bg-white/80 p-1 backdrop-blur-md shadow-[0_1px_2px_rgba(17,17,21,0.03)]"
        role="tablist"
        aria-label="Filter portfolio by role lens"
      >
        {LENS_ORDER.map((id) => {
          const cfg = LENSES[id];
          const active = lens === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setLens(id)}
              className={`relative shrink-0 rounded-full px-2.5 sm:px-3 ${compact ? "py-1 text-[11px] sm:text-[11.5px]" : "py-1.5 text-[11px] sm:text-[12px]"} font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active ? "text-white" : "text-[#5C5C68] hover:text-[#111115]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={layoutIdPrefix}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full lens-gradient-bg shadow-[0_4px_14px_-4px_rgba(17,17,21,0.28)]"
                />
              )}
              <span className="relative z-10">{cfg.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {showCopyLink && (
        <button
          type="button"
          onClick={copyTailoredLink}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E9EE] bg-white/80 px-3 py-1.5 text-[11.5px] font-medium text-[#5C5C68] transition-all hover:border-[#111115]/20 hover:bg-white hover:text-[#111115] cursor-pointer whitespace-nowrap"
          title="Copy shareable link with active role lens"
        >
          <Link2 className="h-3.5 w-3.5" strokeWidth={2} />
          <span>Copy link</span>
        </button>
      )}
    </div>
  );
}
