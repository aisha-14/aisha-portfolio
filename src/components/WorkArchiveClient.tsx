"use client";

import { motion } from "framer-motion";
import { PROJECTS } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { LensSwitcher } from "./LensSwitcher";
import { ProjectCard } from "./ProjectCard";

export function WorkArchiveClient() {
  const { lens, lensConfig } = usePortfolio();

  const matching =
    lens === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.lenses.includes(lens)).sort((a, b) => {
          const ap = a.primaryLens === lens ? 1 : 0;
          const bp = b.primaryLens === lens ? 1 : 0;
          return bp - ap;
        });

  const others =
    lens === "all" ? [] : PROJECTS.filter((p) => !p.lenses.includes(lens));

  return (
    <div className="mx-auto max-w-[1220px] px-4 sm:px-6 pt-10 sm:pt-14 pb-8">
      <div className="max-w-2xl">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
          Project Archive
        </span>
        <h1 className="mt-2 text-[34px] sm:text-[44px] font-bold tracking-[-0.036em] text-[#111115] leading-[1.08]">
          Selected systems, APIs &amp;{" "}
          <span className="lens-gradient-text">data studies.</span>
        </h1>
        <p className="mt-3 text-[15.5px] text-[#5C5C68] leading-relaxed">
          Verified builds from my GitHub and engineering resumes. Non-deployed projects are
          honestly labeled as Case Studies or Workflow Studies — zero invented links or metrics.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E9E9EE] pb-6">
        <LensSwitcher layoutIdPrefix="work-lens-pill" showCopyLink />
        <span className="font-mono text-[11.5px] text-[#7A7A86] tabular-nums">
          Showing {matching.length} of {PROJECTS.length} · {lensConfig.label}
        </span>
      </div>

      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 items-stretch"
      >
        {matching.map((project) => (
          <motion.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="h-full"
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>

      {others.length > 0 && (
        <div className="mt-14 pt-10 border-t border-[#E9E9EE]">
          <div className="mb-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
              Other Domains
            </span>
            <h2 className="mt-1 text-[20px] font-bold tracking-[-0.02em] text-[#111115]">
              Additional work outside {lensConfig.label}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 items-stretch opacity-90">
            {others.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
