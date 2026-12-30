"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { PortraitAvatar } from "./PortraitAvatar";
import { LensSwitcher } from "./LensSwitcher";
import { HeroSpatialDeck } from "./HeroSpatialDeck";
import { SparklineStrip } from "./SparklineStrip";
import { ExperienceMiniCard } from "./ExperienceMiniCard";
import { FeaturedMiniCard } from "./FeaturedMiniCard";
import { CredentialsDeckCard } from "./CredentialsDeckCard";
import { FocusBookCard } from "./FocusBookCard";
import { LocationClockCard } from "./LocationClockCard";
import { ProcessStepperCard } from "./ProcessStepperCard";
import { ProjectCard } from "./ProjectCard";

export function HomeClient() {
  const { lens, displayLens, displayLensConfig, withLensHref } = usePortfolio();

  // Reorder selected 3 projects dynamically according to active ?lens=
  const selectedWork = [...PROJECTS]
    .sort((a, b) => {
      const aPrimary = lens !== "all" && a.primaryLens === lens ? 2 : lens !== "all" && a.lenses.includes(lens) ? 1 : 0;
      const bPrimary = lens !== "all" && b.primaryLens === lens ? 2 : lens !== "all" && b.lenses.includes(lens) ? 1 : 0;
      if (aPrimary !== bPrimary) return bPrimary - aPrimary;
      return Number(b.featured) - Number(a.featured);
    })
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-[1220px] px-4 sm:px-6 pt-8 sm:pt-12 pb-8 space-y-10 sm:space-y-12">
      {/* 1. HERO — 12-col split: 7 Editorial Left + 5 Spatial Deck Right */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <h1 className="text-[36px] sm:text-[48px] xl:text-[54px] font-bold tracking-[-0.038em] leading-[1.09] text-[#111115]">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span>Hi, I&apos;m</span>
              <PortraitAvatar
                sizeClass="h-11 w-11 sm:h-[52px] sm:w-[52px] -my-1"
                priority
                alt={`${PROFILE.name} headshot`}
              />
              <span>{PROFILE.firstName}!</span>
            </span>

            <span className="mt-1 block">
              <span className="text-[#9A9AA4]">I&apos;m a</span>{" "}
              <AnimatePresence mode="wait">
                <motion.span
                  key={`role-${displayLens}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="inline-block text-[#111115]"
                >
                  {displayLensConfig.roleTitle}
                </motion.span>
              </AnimatePresence>{" "}
              <span className="text-[#9A9AA4]">building</span>
            </span>

            <span className="mt-0.5 block min-h-[1.12em]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`phrase-${displayLens}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26 }}
                  className="inline-block lens-gradient-text"
                >
                  {displayLensConfig.heroPhrase}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          {/* Status row */}
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12.5px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 font-medium text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </span>
            <span className="font-mono text-[11.5px] text-[#666672] tabular-nums">
              {PROFILE.degree} · {PROFILE.cgpa} CGPA · {PROFILE.collegeShort}
            </span>
          </div>

          {/* Bio */}
          <p className="mt-4 max-w-[580px] text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#52525C]">
            {PROFILE.heroBio}
          </p>

          {/* CTA row */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={withLensHref("/work")}
              className="cta-primary inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold shadow-[0_8px_22px_-10px_rgba(17,17,21,0.4)]"
            >
              <span className="inline-flex items-center gap-2">
                View my work
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </Link>

            <Link
              href={withLensHref("/contact")}
              className="inline-flex items-center gap-2 rounded-full border border-[#D9D9E2] bg-white/85 px-5 py-3 text-[14px] font-semibold text-[#111115] backdrop-blur-md transition-all hover:border-[#111115]/35 hover:bg-white"
            >
              Get in touch
            </Link>
          </div>

          {/* Dynamic Lens Switcher */}
          <div className="mt-7">
            <LensSwitcher layoutIdPrefix="hero-lens-pill" showCopyLink />
          </div>
        </motion.div>

        {/* Right column — Floating 3D-tilting spatial telemetry card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <HeroSpatialDeck />
        </motion.div>
      </section>

      {/* 2. COMPACT SPARKLINE TELEMETRY STRIP */}
      <SparklineStrip />

      {/* 3. EDITORIAL BENTO GRID — 2 Rows of 3 Equal-Height Cards */}
      <section aria-label="Profile highlights" className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ExperienceMiniCard />
        <FeaturedMiniCard />
        <CredentialsDeckCard />
        <FocusBookCard />
        <LocationClockCard />
        <ProcessStepperCard />
      </section>

      {/* 4. SELECTED WORK — Equal-Height 3-Col Showcase */}
      <section aria-label="Selected work" className="pt-2">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
              Selected Work
            </div>
            <h2 className="mt-1 text-[26px] sm:text-[32px] font-bold tracking-[-0.032em] text-[#111115] leading-tight">
              Recent builds &amp; case studies
            </h2>
          </div>

          <Link
            href={withLensHref("/work")}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#111115] transition-colors hover:text-[var(--lens-a)] shrink-0"
          >
            <span>Explore all {PROJECTS.length} projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {selectedWork.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
