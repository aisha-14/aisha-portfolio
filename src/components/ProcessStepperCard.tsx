"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROCESS_STEPS } from "@/data/portfolio";
import { PrismaticCard } from "./PrismaticCard";

export function ProcessStepperCard() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = PROCESS_STEPS[activeIdx];
  const progressPct = ((activeIdx + 1) / PROCESS_STEPS.length) * 100;

  return (
    <PrismaticCard className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
          How I Engineer
        </span>
        <span className="font-mono text-[10.5px] font-semibold text-[#52525C] tabular-nums">
          Step {active.number} / 0{PROCESS_STEPS.length}
        </span>
      </div>

      {/* 5-node horizontal progress track */}
      <div className="relative mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#EFEFF4]">
        <motion.div
          animate={{ width: `${progressPct}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="h-full rounded-full lens-gradient-bg"
        />
      </div>

      {/* 5 step pills strictly on ONE horizontal row with zero orphaned wrapping */}
      <div
        className="mt-3 grid grid-cols-5 gap-1 flex-nowrap"
        role="tablist"
        aria-label="Engineering workflow steps"
      >
        {PROCESS_STEPS.map((step, i) => {
          const isActive = i === activeIdx;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIdx(i)}
              className={`inline-flex items-center justify-center rounded-full px-1 py-1.5 font-mono text-[10px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                isActive
                  ? "border-transparent bg-[#111115] text-white shadow-sm"
                  : "border-[#E9E9EE] bg-[#F8F8FA] text-[#5C5C68] hover:border-[#D4D4DF] hover:text-[#111115]"
              }`}
              title={`${step.number} ${step.label}`}
            >
              <span>
                {step.number}{" "}
                <span className="hidden xl:inline font-sans font-semibold text-[10px]">
                  {step.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Active step content */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8E8E9A]">
              {active.number} · {active.label}
            </div>
            <h3 className="mt-1 text-[15.5px] font-bold tracking-[-0.02em] text-[#111115] leading-snug">
              {active.title}
            </h3>
            <p className="mt-1.5 text-[12.5px] text-[#5C5C68] leading-relaxed">
              {active.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* 3 muted micro-deliverable tags */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E9E9EE]/80">
          {active.deliverables.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#666672]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </PrismaticCard>
  );
}
