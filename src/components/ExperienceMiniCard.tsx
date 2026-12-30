"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";
import { PrismaticCard } from "./PrismaticCard";
import { usePortfolio } from "./PortfolioProvider";

export function ExperienceMiniCard() {
  const { withLensHref } = usePortfolio();
  const rows = [...EXPERIENCES.slice(0, 2), EDUCATION];

  return (
    <PrismaticCard className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
          Experience
        </span>
        <Link
          href={withLensHref("/experience")}
          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#111115] transition-colors hover:text-[var(--lens-a)]"
        >
          <span>Full timeline</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="relative mt-5 flex flex-1 flex-col justify-between gap-4">
        {/* Vertical gradient timeline line */}
        <div
          aria-hidden="true"
          className="absolute top-4 bottom-4 left-[17px] w-[2px] rounded-full bg-gradient-to-b from-violet-400 via-emerald-400 to-rose-300 opacity-55"
        />

        {rows.map((item) => (
          <div key={item.id} className="relative flex items-start gap-3.5">
            <span
              className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.badgeGradient} font-mono text-[11px] font-bold text-white shadow-[0_6px_16px_-6px_rgba(17,17,21,0.3)] ring-2 ring-white`}
            >
              {item.shortCode}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="truncate text-[13.5px] font-bold tracking-[-0.015em] text-[#111115]">
                  {item.type === "Education" ? "MACET (BEU)" : item.organization.split(" - ")[0]}
                </h3>
                <span className="shrink-0 font-mono text-[10px] text-[#8E8E9A] tabular-nums">
                  {item.period.split(" – ")[0]}
                </span>
              </div>
              <p className="truncate text-[12px] text-[#5C5C68]">{item.role}</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {item.impactPills.slice(0, 2).map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-2 py-0.5 font-mono text-[10px] font-medium text-[#52525C]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </PrismaticCard>
  );
}
