"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { PrismaticCard } from "./PrismaticCard";

export function FocusBookCard() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), {
    stiffness: 260,
    damping: 24,
  });

  return (
    <PrismaticCard className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
          {PROFILE.focusCard.eyebrow}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#E9E9EE] bg-[#F8F8FA] px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#666672]">
          <Sparkles className="h-2.5 w-2.5" style={{ color: "var(--lens-a)" }} />
          2026
        </span>
      </div>

      {/* 3D tilting studio notebook cover */}
      <div
        className="mt-4 flex flex-1 items-center justify-center"
        style={{ perspective: 900 }}
        onMouseMove={(e) => {
          const rect = ref.current?.getBoundingClientRect();
          if (!rect) return;
          mx.set((e.clientX - rect.left) / rect.width - 0.5);
          my.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
        <motion.div
          ref={ref}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative flex w-full max-w-[270px] min-h-[166px] overflow-hidden rounded-[18px] border border-[#E5E5EC] bg-gradient-to-br from-white via-[#F5F4FF] to-[#EEF8F6] shadow-[0_20px_42px_-18px_rgba(17,17,21,0.22),inset_0_1px_0_rgba(255,255,255,1)]"
        >
          {/* Left spine */}
          <div
            aria-hidden="true"
            className="w-3 shrink-0 lens-gradient-bg opacity-85"
          />

          <div className="flex flex-1 flex-col justify-between p-4 studio-dot-grid">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#7A7A86]">
              {PROFILE.focusCard.edition}
            </div>

            <div className="my-2">
              <h3 className="text-[16px] font-bold tracking-[-0.025em] text-[#111115] leading-tight">
                {PROFILE.focusCard.title}
              </h3>
              <p className="mt-1 text-[11.5px] text-[#5C5C68] leading-snug">
                {PROFILE.focusCard.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-1">
              {PROFILE.focusCard.topics.slice(0, 2).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#E4E4EC] bg-white/90 px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#464652]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </PrismaticCard>
  );
}
