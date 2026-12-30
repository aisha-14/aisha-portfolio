import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { PROJECTS } from "@/data/portfolio";
import { MermaidDiagram } from "@/components/MermaidDiagram";
import { PrismaticCard } from "@/components/PrismaticCard";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [project.coverImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <article className="mx-auto max-w-[1040px] px-4 sm:px-6 pt-10 sm:pt-14 pb-12">
      {/* Back link */}
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E9EE] bg-white/85 px-3.5 py-1.5 text-[12.5px] font-medium text-[#52525C] transition-colors hover:border-[#111115]/25 hover:text-[#111115]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>All work</span>
      </Link>

      {/* Header */}
      <header className="mt-7">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[10.5px] font-semibold ${
              project.status === "Live"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-indigo-200 bg-indigo-50 text-indigo-700"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.status === "Live" ? "bg-emerald-500" : "bg-indigo-500"
              }`}
            />
            {project.status}
          </span>
          <span className="font-mono text-[11.5px] text-[#7A7A86]">
            {project.category} · {project.timeline}
          </span>
        </div>

        <h1 className="mt-3 text-[32px] sm:text-[46px] font-bold tracking-[-0.036em] text-[#111115] leading-[1.08]">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-[16px] sm:text-[17.5px] leading-[1.6] text-[#52525C]">
          {project.summary}
        </p>

        {/* Verified Links Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold"
            >
              <span className="inline-flex items-center gap-1.5">
                {project.liveLabel ?? "Visit Live Demo"}
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D9D9E2] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#111115] hover:border-[#111115]/40"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View on GitHub</span>
            </a>
          )}
          {!project.liveUrl && !project.githubUrl && (
            <span className="inline-flex items-center rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-4 py-2 font-mono text-[11.5px] text-[#666672]">
              Documented {project.status} — resume &amp; architecture walkthrough
            </span>
          )}
          {project.metricsNote && (
            <span className="font-mono text-[11px] text-emerald-700">
              {project.metricsNote}
            </span>
          )}
        </div>
      </header>

      {/* 4-column hairline metadata strip */}
      <div className="mt-8 grid grid-cols-2 gap-4 rounded-[20px] border border-[#E9E9EE] bg-white/80 p-5 backdrop-blur-md sm:grid-cols-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8E8E9A]">
            Role
          </div>
          <div className="mt-1 text-[13.5px] font-semibold text-[#111115]">
            {project.role}
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8E8E9A]">
            Timeline
          </div>
          <div className="mt-1 font-mono text-[13px] font-semibold text-[#111115] tabular-nums">
            {project.timeline}
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8E8E9A]">
            Category
          </div>
          <div className="mt-1 text-[13.5px] font-semibold text-[#111115]">
            {project.category}
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8E8E9A]">
            Stack
          </div>
          <div className="mt-1 text-[13px] font-medium text-[#3C3C46]">
            {project.stack.slice(0, 3).join(", ")}
            {project.stack.length > 3 ? ` +${project.stack.length - 3}` : ""}
          </div>
        </div>
      </div>

      {/* Framed Hero Artwork */}
      <div
        className={`mt-8 overflow-hidden rounded-[26px] border border-[#E9E9EE] bg-gradient-to-br ${project.matGradient} p-3 sm:p-5 shadow-[0_24px_56px_-28px_rgba(17,17,21,0.18)]`}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-white shadow-sm">
          <Image
            src={project.coverImage}
            alt={`${project.title} showcase artwork`}
            fill
            priority
            sizes="(max-width: 1040px) 100vw, 980px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Narrative Sections */}
      <div className="mt-12 space-y-10">
        <section>
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
            01 · The Problem
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.7] text-[#3F3F4A]">
            {project.problem}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
            02 · Architecture &amp; Data Flow
          </h2>
          <div className="mt-4">
            <MermaidDiagram
              chart={project.mermaid}
              caption={`${project.shortTitle} — System Pipeline`}
            />
          </div>
          <ul className="mt-5 space-y-2.5 text-[15px] leading-[1.65] text-[#3F3F4A] list-disc pl-5">
            {project.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
            03 · Key Engineering Highlights
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {project.highlights.map((h) => (
              <PrismaticCard key={h.title} className="p-5">
                <h3 className="text-[15px] font-bold tracking-[-0.02em] text-[#111115]">
                  {h.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5C5C68]">
                  {h.detail}
                </p>
              </PrismaticCard>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
            04 · Outcomes &amp; QA
          </h2>
          <PrismaticCard className="mt-4 p-6">
            <ul className="space-y-3">
              {project.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-[14.5px] text-[#32323B] leading-relaxed">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-[#E9E9EE] flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-3 py-1 font-mono text-[11px] font-medium text-[#464652]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </PrismaticCard>
        </section>
      </div>

      {/* Previous / Next Footer Cards */}
      <nav
        aria-label="Case study pagination"
        className="mt-14 pt-8 border-t border-[#E9E9EE] grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <Link
          href={`/work/${prevProject.slug}`}
          className="studio-card studio-card-hover group p-5 flex flex-col"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#8E8E9A]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Previous project
          </span>
          <span className="mt-1.5 text-[16px] font-bold text-[#111115] group-hover:text-[var(--lens-a)] transition-colors">
            {prevProject.title}
          </span>
        </Link>

        <Link
          href={`/work/${nextProject.slug}`}
          className="studio-card studio-card-hover group p-5 flex flex-col sm:items-end sm:text-right"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#8E8E9A]">
            Next project
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1.5 text-[16px] font-bold text-[#111115] group-hover:text-[var(--lens-a)] transition-colors">
            {nextProject.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}
