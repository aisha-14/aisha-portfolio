"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import type { ProjectItem } from "@/data/portfolio";
import { PrismaticCard } from "./PrismaticCard";
import { usePortfolio } from "./PortfolioProvider";

const STATUS_STYLES: Record<ProjectItem["statusColor"], string> = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
  amber: "bg-amber-50 text-amber-700 border-amber-200/80",
  violet: "bg-violet-50 text-violet-700 border-violet-200/80",
  sky: "bg-sky-50 text-sky-700 border-sky-200/80",
};

const DOT_STYLES: Record<ProjectItem["statusColor"], string> = {
  emerald: "bg-emerald-500",
  indigo: "bg-indigo-500",
  amber: "bg-amber-500",
  violet: "bg-violet-500",
  sky: "bg-sky-500",
};

export function ProjectCard({ project }: { project: ProjectItem }) {
  const { withLensHref } = usePortfolio();
  const visibleStack = project.stack.slice(0, 3);
  const extraCount = Math.max(0, project.stack.length - 3);

  return (
    <PrismaticCard className="group flex h-full flex-col overflow-hidden p-3.5">
      {/* Thick luminous pastel-gradient showcase mat */}
      <Link
        href={withLensHref(`/work/${project.slug}`)}
        className={`relative block overflow-hidden rounded-[18px] bg-gradient-to-br ${project.matGradient} p-2.5`}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-white shadow-[0_8px_24px_-12px_rgba(17,17,21,0.18)]">
          <Image
            src={project.coverImage}
            alt={`${project.title} preview artwork`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <span
            className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md ${STATUS_STYLES[project.statusColor]}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[project.statusColor]}`} />
            {project.status}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col px-1.5 pt-4 pb-1">
        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[#8A8A96]">
          <span className="truncate">{project.category}</span>
          <span className="shrink-0 tabular-nums">{project.timeline}</span>
        </div>

        <Link href={withLensHref(`/work/${project.slug}`)} className="mt-1.5 block">
          <h3 className="text-[17px] font-bold tracking-[-0.025em] text-[#111115] leading-snug transition-colors group-hover:text-[var(--lens-a)]">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-[13.5px] text-[#5C5C68] leading-relaxed">
          {project.summary}
        </p>

        {/* Single-line clamped tech stack (max 3 pills + +N) */}
        <div className="mt-4 flex flex-nowrap items-center gap-1.5 overflow-hidden">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="shrink-0 whitespace-nowrap rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#52525C]"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="shrink-0 whitespace-nowrap rounded-full border border-[#E9E9EE] bg-white px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#8A8A96]">
              +{extraCount}
            </span>
          )}
        </div>

        {/* Flush bottom action row */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-[#E9E9EE]/90 pt-3">
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-emerald-700 transition-colors hover:text-emerald-800 whitespace-nowrap"
                >
                  <span>{project.liveLabel ?? "Live Demo"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#3C3C46] transition-colors hover:text-[#111115] whitespace-nowrap"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              <Link
                href={withLensHref(`/work/${project.slug}`)}
                className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#111115] transition-colors hover:text-[var(--lens-a)] whitespace-nowrap"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Case Study</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PrismaticCard>
  );
}
