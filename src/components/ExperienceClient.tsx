"use client";

import { Award, GraduationCap, Layers, MapPin, Table2 } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  SKILL_GROUPS,
  type CertificationItem,
} from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { LensSwitcher } from "./LensSwitcher";
import { PrismaticCard } from "./PrismaticCard";

function CertIcon({ name }: { name: CertificationItem["iconName"] }) {
  if (name === "award") return <Award className="h-4 w-4" />;
  if (name === "table") return <Table2 className="h-4 w-4" />;
  return <Layers className="h-4 w-4" />;
}

export function ExperienceClient() {
  const { lens, lensConfig } = usePortfolio();

  return (
    <div className="mx-auto max-w-[1220px] px-4 sm:px-6 pt-10 sm:pt-14 pb-8 space-y-14">
      {/* Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
            Career &amp; Foundations
          </span>
          <h1 className="mt-2 text-[34px] sm:text-[44px] font-bold tracking-[-0.036em] text-[#111115] leading-[1.08]">
            Experience, credentials &amp;{" "}
            <span className="lens-gradient-text">technical matrix.</span>
          </h1>
          <p className="mt-3 text-[15.5px] text-[#5C5C68] leading-relaxed">
            Internships spanning SAP ABAP enterprise workflows, Python/SQL data quality, and
            full-stack web development — paired with verified academic and certification milestones.
          </p>
        </div>
        <LensSwitcher layoutIdPrefix="exp-lens-pill" showCopyLink compact />
      </div>

      {/* Experience Timeline */}
      <section aria-label="Internship timeline">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A] mb-5">
          Internships &amp; Training
        </h2>

        <div className="relative space-y-5">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-6 bottom-6 left-[27px] w-[2px] rounded-full bg-gradient-to-b from-violet-400 via-emerald-400 to-sky-400 opacity-50"
          />

          {EXPERIENCES.map((item) => {
            const highlighted = lens === "all" || item.lenses.includes(lens);
            return (
              <PrismaticCard
                key={item.id}
                className={`p-5 sm:p-6 transition-opacity ${
                  highlighted ? "opacity-100" : "opacity-60"
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <span
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.badgeGradient} font-mono text-[13px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(17,17,21,0.3)] ring-2 ring-white`}
                  >
                    {item.shortCode}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-[19px] font-bold tracking-[-0.025em] text-[#111115]">
                          {item.role}
                        </h3>
                        <p className="text-[14px] font-medium text-[#52525C]">
                          {item.organization}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#7A7A86] tabular-nums">
                        <span>{item.period}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-[14px] text-[#4A4A55] leading-relaxed list-disc pl-4">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#52525C]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </PrismaticCard>
            );
          })}
        </div>
      </section>

      {/* Education */}
      <section aria-label="Education">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A] mb-5">
          Education
        </h2>
        <PrismaticCard className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white shadow-[0_8px_20px_-8px_rgba(217,119,6,0.4)]">
              <GraduationCap className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-[19px] font-bold tracking-[-0.025em] text-[#111115]">
                    {EDUCATION.role}
                  </h3>
                  <p className="text-[14px] font-medium text-[#52525C]">
                    {EDUCATION.organization}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#7A7A86] tabular-nums">
                  <span>{EDUCATION.period}</span>
                  <span>·</span>
                  <span>{EDUCATION.location}</span>
                </div>
              </div>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50/90 px-3 py-1 font-mono text-[11.5px] font-semibold text-amber-800">
                CGPA: 8.15 / 10.0
              </div>

              <ul className="mt-4 space-y-2 text-[14px] text-[#4A4A55] leading-relaxed list-disc pl-4">
                {EDUCATION.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </PrismaticCard>
      </section>

      {/* Certifications */}
      <section aria-label="Certifications">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A] mb-5">
          Certifications &amp; Achievements
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <PrismaticCard key={cert.id} className="flex h-full flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${cert.accentGradient} text-white shadow-sm`}
                >
                  <CertIcon name={cert.iconName} />
                </span>
                <span className="rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#52525C]">
                  {cert.credential}
                </span>
              </div>
              <h3 className="mt-4 text-[16px] font-bold tracking-[-0.02em] text-[#111115]">
                {cert.title}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-[#7A7A86]">
                {cert.issuer} · {cert.date}
              </p>
              <p className="mt-3 text-[13.5px] text-[#5C5C68] leading-relaxed">
                {cert.description}
              </p>
            </PrismaticCard>
          ))}
        </div>
      </section>

      {/* Skills Matrix (zero bogus percentage bars!) */}
      <section aria-label="Technical skills matrix">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
              Skills Matrix
            </h2>
            <p className="mt-1 text-[14px] text-[#666672]">
              Grouped by capability domain · highlighting{" "}
              <span className="font-semibold text-[#111115]">{lensConfig.label}</span> focus.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const active =
              lens === "all" || lensConfig.highlightedSkillGroups.includes(group.id);
            return (
              <PrismaticCard
                key={group.id}
                className={`flex flex-col p-5 bg-gradient-to-br ${group.bgTint} transition-all ${
                  active
                    ? "opacity-100 ring-1 ring-[var(--lens-border)]"
                    : "opacity-55"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[15.5px] font-bold tracking-[-0.02em] text-[#111115]">
                    {group.title}
                  </h3>
                  <span className={`h-2.5 w-2.5 rounded-full ${group.dotClass}`} />
                </div>
                <p className="mt-0.5 text-[12px] text-[#666672]">{group.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/95 bg-white/90 px-2.5 py-1 text-[11.5px] font-medium text-[#2E2E36] shadow-[0_1px_2px_rgba(17,17,21,0.03)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </PrismaticCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
