"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

export function ResumeModal() {
  const { resumeOpen, setResumeOpen, assets } = usePortfolio();
  const [edition, setEdition] = useState<"data" | "fullstack">("data");

  const active = PROFILE.resumes[edition];
  const exists =
    edition === "data" ? assets.hasResume : assets.hasFullStackResume;

  return (
    <AnimatePresence>
      {resumeOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#111115]/25 p-4 backdrop-blur-sm"
          onClick={() => setResumeOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[24px] border border-[#E9E9EE] bg-white shadow-[0_32px_80px_-24px_rgba(17,17,21,0.3)]"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E9EE] px-5 py-3.5 bg-[#FAFAFC]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#111115] text-white shrink-0">
                  <FileText className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-[14.5px] font-bold tracking-[-0.02em] text-[#111115] truncate">
                    {PROFILE.name} — Resume
                  </h2>
                  <p className="font-mono text-[10.5px] text-[#7A7A86] truncate">
                    {active.highlights}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {assets.hasResume && assets.hasFullStackResume && (
                  <div className="inline-flex rounded-full border border-[#E9E9EE] bg-white p-0.5 text-[11.5px]">
                    <button
                      type="button"
                      onClick={() => setEdition("data")}
                      className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                        edition === "data"
                          ? "bg-[#111115] text-white"
                          : "text-[#666672] hover:text-[#111115]"
                      }`}
                    >
                      Data & Systems
                    </button>
                    <button
                      type="button"
                      onClick={() => setEdition("fullstack")}
                      className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                        edition === "fullstack"
                          ? "bg-[#111115] text-white"
                          : "text-[#666672] hover:text-[#111115]"
                      }`}
                    >
                      Full-Stack
                    </button>
                  </div>
                )}

                {exists && (
                  <>
                    <a
                      href={active.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E9EE] bg-white px-3 py-1.5 text-[12px] font-medium text-[#111115] hover:bg-[#F3F3F7]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open</span>
                    </a>
                    <a
                      href={active.path}
                      download={active.filename}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#111115] px-3.5 py-1.5 text-[12px] font-medium text-white hover:opacity-90"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </a>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E9E9EE] bg-white text-[#5C5C68] hover:text-[#111115] cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Viewer */}
            <div className="flex-1 bg-[#F3F3F7] p-3 sm:p-4">
              {exists ? (
                <iframe
                  key={active.path}
                  src={`${active.path}#view=FitH`}
                  title={`${PROFILE.name} ${active.label} Resume`}
                  className="h-full w-full rounded-[14px] border border-[#E9E9EE] bg-white"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center rounded-[16px] border border-dashed border-[#D6D6DF] bg-white p-8 text-center">
                  <FileText className="h-10 w-10 text-[#9A9AA4]" />
                  <p className="mt-3 text-[15px] font-semibold text-[#111115]">
                    Resume PDF not found
                  </p>
                  <p className="mt-1 max-w-sm text-[13px] text-[#666672]">
                    Drop your PDF at <code className="font-mono">public/resume/{active.filename}</code>{" "}
                    to enable live preview and one-click download.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
