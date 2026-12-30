import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { EDUCATION, PROFILE } from "@/data/portfolio";
import { PortraitAvatar } from "@/components/PortraitAvatar";
import { PrismaticCard } from "@/components/PrismaticCard";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, engineering philosophy, and focus areas of Aisha Hassan (B.Tech CSE, 2026).",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-4 sm:px-6 pt-10 sm:pt-14 pb-10 space-y-12">
      {/* Intro */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 flex justify-center lg:justify-start">
          <div className="relative rounded-[32px] border border-[#E9E9EE] bg-white/80 p-3 shadow-[0_24px_60px_-24px_rgba(17,17,21,0.16)] backdrop-blur-xl">
            <PortraitAvatar
              sizeClass="h-56 w-56 sm:h-64 sm:w-64"
              className="!rounded-[24px] !ring-0"
              priority
              alt={`${PROFILE.name} portrait`}
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
            About &amp; Beyond Code
          </span>
          <h1 className="mt-2 text-[34px] sm:text-[44px] font-bold tracking-[-0.036em] text-[#111115] leading-[1.08]">
            Thoughtful engineering backed by{" "}
            <span className="lens-gradient-text">data discipline.</span>
          </h1>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-[#4A4A55]">
            {PROFILE.aboutIntro}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="rounded-full border border-[#E9E9EE] bg-white/90 px-3.5 py-1.5 font-mono text-[11.5px] text-[#3F3F4A]">
              {PROFILE.locationLabel}
            </span>
            <span className="rounded-full border border-[#E9E9EE] bg-white/90 px-3.5 py-1.5 font-mono text-[11.5px] text-[#3F3F4A]">
              {PROFILE.degree} · {PROFILE.cgpa} CGPA
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 font-mono text-[11.5px] font-medium text-emerald-700">
              {PROFILE.availability}
            </span>
          </div>
        </div>
      </section>

      {/* Story */}
      <PrismaticCard className="p-6 sm:p-8">
        <div className="max-w-3xl space-y-4 text-[15.5px] leading-[1.72] text-[#3F3F4A]">
          {PROFILE.aboutParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <div className="mt-7 pt-6 border-t border-[#E9E9EE] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-[#52525C]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              {EDUCATION.organization}
            </span>
            <span className="text-[#C4C4D0]">·</span>
            <span className="font-mono text-[11.5px] text-[#7A7A86]">
              {EDUCATION.period}
            </span>
          </div>

          <Link
            href="/experience"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#111115] hover:text-[var(--lens-a)] transition-colors"
          >
            <span>See full timeline</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </PrismaticCard>

      {/* Interests / Craft Focus */}
      <section aria-label="Areas of curiosity and craft">
        <div className="mb-5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
            Craft &amp; Focus Areas
          </span>
          <h2 className="mt-1 text-[24px] font-bold tracking-[-0.028em] text-[#111115]">
            Where I spend my energy
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PROFILE.interests.map((item) => (
            <PrismaticCard key={item.title} className="p-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F3F3F8] text-[#111115]">
                  <Sparkles className="h-4 w-4" style={{ color: "var(--lens-a)" }} />
                </span>
                <div>
                  <h3 className="text-[15.5px] font-bold tracking-[-0.02em] text-[#111115]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5C5C68]">
                    {item.detail}
                  </p>
                </div>
              </div>
            </PrismaticCard>
          ))}
        </div>
      </section>
    </div>
  );
}
