"use client";

import Link from "next/link";
import { ArrowUpRight, Copy } from "lucide-react";
import { ENGINEERING_LINKS, PROFILE } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

export function Footer() {
  const { copyText, withLensHref, setResumeOpen } = usePortfolio();

  return (
    <footer className="relative z-10 mt-20 border-t border-[#E9E9EE] bg-white/60 backdrop-blur-md">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111115] font-mono text-[11px] font-semibold text-white">
                {PROFILE.monogram}
              </span>
              <span className="text-[15px] font-bold tracking-[-0.03em] text-[#111115]">
                {PROFILE.name}
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-emerald-700 border border-emerald-200/70">
                {PROFILE.availability}
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-[13px] text-[#666672] leading-relaxed">
              {PROFILE.degree} ({PROFILE.collegeShort}, 2026) · Building clean web applications,
              audited data pipelines, and SAP enterprise workflows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#5C5C68]">
            {ENGINEERING_LINKS.map((item) => (
              <Link
                key={item.href}
                href={withLensHref(item.href)}
                className="transition-colors hover:text-[#111115]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="transition-colors hover:text-[#111115] cursor-pointer"
            >
              Resume
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E9E9EE]/80 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px] text-[#7A7A86]">
            <span>{PROFILE.locationLabel}</span>
            <span>·</span>
            <button
              type="button"
              onClick={() => copyText(PROFILE.email, `Copied ${PROFILE.email}`)}
              className="inline-flex items-center gap-1 hover:text-[#111115] transition-colors cursor-pointer"
            >
              <span>{PROFILE.email}</span>
              <Copy className="h-3 w-3" />
            </button>
          </div>

          <div className="flex items-center gap-4 text-[12.5px] font-medium text-[#5C5C68]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#111115] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#111115] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
