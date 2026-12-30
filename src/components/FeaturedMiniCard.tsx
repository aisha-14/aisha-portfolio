"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { PrismaticCard } from "./PrismaticCard";
import { usePortfolio } from "./PortfolioProvider";

export function FeaturedMiniCard() {
  const { lens, withLensHref } = usePortfolio();

  const sorted = [...PROJECTS].sort((a, b) => {
    const aMatch = lens !== "all" && a.primaryLens === lens ? 1 : 0;
    const bMatch = lens !== "all" && b.primaryLens === lens ? 1 : 0;
    if (aMatch !== bMatch) return bMatch - aMatch;
    return Number(b.featured) - Number(a.featured);
  });
  const topTwo = sorted.slice(0, 2);

  return (
    <PrismaticCard className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
          Featured Work
        </span>
        <Link
          href={withLensHref("/work")}
          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#111115] transition-colors hover:text-[var(--lens-a)]"
        >
          <span>All projects</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-3">
        {topTwo.map((project, idx) => {
          const tint =
            idx === 0
              ? "bg-indigo-50/75 border-indigo-100/90 hover:border-indigo-200"
              : "bg-emerald-50/75 border-emerald-100/90 hover:border-emerald-200";
          const dotColor = project.status === "Live" ? "bg-emerald-500" : "bg-indigo-500";
          return (
            <Link
              key={project.slug}
              href={withLensHref(`/work/${project.slug}`)}
              className={`group flex flex-1 items-center gap-3.5 rounded-[18px] border p-3 transition-all ${tint}`}
            >
              <div className="relative h-[68px] w-[92px] shrink-0 overflow-hidden rounded-[12px] border border-white/90 bg-white shadow-sm">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  sizes="100px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                  <span className="font-mono text-[10px] font-medium text-[#5C5C68]">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-0.5 truncate text-[13.5px] font-bold tracking-[-0.015em] text-[#111115]">
                  {project.shortTitle}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-[11.5px] text-[#5C5C68]">
                  {project.tagline}
                </p>
                <span className="mt-1.5 inline-flex rounded-full border border-white/90 bg-white/90 px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#3F3F4A]">
                  {project.stack[0]}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </PrismaticCard>
  );
}
