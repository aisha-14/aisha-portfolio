"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { PrismaticCard } from "./PrismaticCard";

export function ContactClient() {
  const { copyText, setResumeOpen, assets, showToast } = usePortfolio();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    if (endpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        });
        if (res.ok) {
          setSubmitted(true);
          setName("");
          setEmail("");
          setMessage("");
          showToast("Message sent successfully");
        } else {
          showToast("Could not send — opening email client instead");
          window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
            `Portfolio Inquiry from ${name}`
          )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`;
        }
      } catch {
        showToast("Network error — opening email client");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest mailto fallback when Formspree endpoint isn't configured
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    showToast("Opened your email client");
  };

  return (
    <div className="mx-auto max-w-[1220px] px-4 sm:px-6 pt-10 sm:pt-14 pb-8">
      <div className="max-w-2xl">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
          Contact Hub
        </span>
        <h1 className="mt-2 text-[34px] sm:text-[44px] font-bold tracking-[-0.036em] text-[#111115] leading-[1.08]">
          Let&apos;s build something{" "}
          <span className="lens-gradient-text">dependable together.</span>
        </h1>
        <p className="mt-3 text-[15.5px] text-[#5C5C68] leading-relaxed">
          Open to 2026 graduate roles across Software Engineering, Full-Stack Web, Java/Python
          Backend, Data Quality / Analytics, and Enterprise SAP systems.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Direct channels + Resume */}
        <div className="space-y-4 lg:col-span-5">
          {/* Email Copy Card */}
          <PrismaticCard className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 border border-violet-100">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8E8E9A]">
                    Email
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-[14.5px] font-semibold text-[#111115] hover:text-[var(--lens-a)]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(PROFILE.email, `Copied ${PROFILE.email}`)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-3 py-1.5 text-[11.5px] font-medium text-[#52525C] hover:bg-white hover:text-[#111115] cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </button>
            </div>
          </PrismaticCard>

          {/* Phone Copy Card */}
          <PrismaticCard className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8E8E9A]">
                    Phone
                  </div>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="block font-mono text-[14.5px] font-semibold text-[#111115] hover:text-emerald-700"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(PROFILE.phone, `Copied ${PROFILE.phone}`)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-3 py-1.5 text-[11.5px] font-medium text-[#52525C] hover:bg-white hover:text-[#111115] cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </button>
            </div>
          </PrismaticCard>

          {/* Social Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-card studio-card-hover flex items-center justify-between p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[13.5px] font-semibold text-[#111115]">LinkedIn</div>
                  <div className="font-mono text-[10px] text-[#7A7A86]">Profile</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#8E8E9A]" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-card studio-card-hover flex items-center justify-between p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3F3F7] text-[#111115] border border-[#E9E9EE]">
                  <GitHubIcon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[13.5px] font-semibold text-[#111115]">GitHub</div>
                  <div className="font-mono text-[10px] text-[#7A7A86]">@{PROFILE.githubHandle}</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#8E8E9A]" />
            </a>
          </div>

          {/* Resume Card */}
          <PrismaticCard className="p-5 bg-gradient-to-br from-violet-50/60 via-white to-sky-50/60">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111115] text-white">
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-[15px] font-bold text-[#111115]">Resume PDF Editions</h2>
                <p className="text-[12.5px] text-[#5C5C68]">
                  Preview or download Data &amp; Systems or Full-Stack versions.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111115] px-4 py-2 text-[12.5px] font-semibold text-white hover:opacity-90 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Preview Resume</span>
              </button>
              {assets.hasResume && (
                <a
                  href={PROFILE.resumes.data.path}
                  download={PROFILE.resumes.data.filename}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E9EE] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#111115] hover:bg-[#F8F8FA]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
              )}
            </div>
            <div className="mt-3 flex items-center gap-1.5 font-mono text-[10.5px] text-[#7A7A86]">
              <MapPin className="h-3 w-3" />
              <span>{PROFILE.locationLabel} · IST (UTC+5:30)</span>
            </div>
          </PrismaticCard>
        </div>

        {/* Right: Contact Form */}
        <PrismaticCard className="p-6 sm:p-7 lg:col-span-7 flex flex-col justify-between">
          <div>
            <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#111115]">
              Send a message
            </h2>
            <p className="mt-1 text-[13.5px] text-[#666672]">
              {endpoint
                ? "Messages go straight to Aisha's inbox."
                : "Fills and opens your default mail app directly — no third-party tracker required."}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#7A7A86]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Hiring Manager"
                    className="mt-1.5 w-full rounded-xl border border-[#E5E5EC] bg-[#FAFAFC] px-3.5 py-2.5 text-[14px] text-[#111115] placeholder:text-[#9A9AA4] outline-none transition-colors focus:border-[var(--lens-a)] focus:bg-white"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#7A7A86]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#E5E5EC] bg-[#FAFAFC] px-3.5 py-2.5 text-[14px] text-[#111115] placeholder:text-[#9A9AA4] outline-none transition-colors focus:border-[var(--lens-a)] focus:bg-white"
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#7A7A86]">
                  Message
                </span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, team context, or a project you'd like to discuss..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#E5E5EC] bg-[#FAFAFC] px-3.5 py-2.5 text-[14px] text-[#111115] placeholder:text-[#9A9AA4] outline-none transition-colors focus:border-[var(--lens-a)] focus:bg-white"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="cta-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold cursor-pointer disabled:opacity-60"
                >
                  <span className="inline-flex items-center gap-2">
                    <Send className="h-3.5 w-3.5" />
                    {submitting ? "Sending..." : endpoint ? "Send message" : "Compose email"}
                  </span>
                </button>

                {submitted && (
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-emerald-700">
                    <Check className="h-4 w-4" />
                    Ready — looking forward to connecting!
                  </span>
                )}
              </div>
            </form>
          </div>
        </PrismaticCard>
      </div>
    </div>
  );
}
