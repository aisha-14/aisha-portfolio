"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SPARKLINE_METRICS } from "@/data/portfolio";
import { PrismaticCard } from "./PrismaticCard";

function makeSparkData(values: number[], width = 76, height = 26) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = Math.max(max - min, 0.5);
  const step = width / Math.max(values.length - 1, 1);

  const pts = values.map((v, i) => ({
    x: i * step,
    y: height - 3 - ((v - min) / span) * (height - 6),
  }));

  const path = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  return { path, last: pts[pts.length - 1] };
}

export function SparklineStrip() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setPhase((p) => (p + 1) % 360);
    }, 1100);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  return (
    <section
      aria-label="Verified profile snapshot"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
    >
      {SPARKLINE_METRICS.map((m, cardIdx) => {
        const dynamicPts = prefersReduced
          ? m.points
          : m.points.map((v, idx) => {
              const range = Math.max(...m.points) - Math.min(...m.points) || 1;
              const wobble =
                idx === m.points.length - 1
                  ? 0
                  : Math.sin(phase * 0.7 + cardIdx * 1.3 + idx * 0.9) * range * 0.08;
              return v + wobble;
            });

        const { path, last } = makeSparkData(dynamicPts);

        return (
          <PrismaticCard
            key={m.id}
            className="flex flex-col justify-between p-4 !rounded-[20px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-mono text-[22px] font-bold tracking-[-0.04em] text-[#111115] tabular-nums leading-none">
                  {m.value}
                </div>
                <div className="mt-1.5 text-[12px] font-semibold text-[#2E2E36]">
                  {m.label}
                </div>
              </div>
              <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${m.dotClass}`} />
            </div>

            <div className="mt-3 flex items-end justify-between gap-2">
              <span className="truncate font-mono text-[10px] text-[#8A8A96]">
                {m.sub}
              </span>
              <svg
                viewBox="0 0 76 26"
                className="h-[22px] w-[62px] shrink-0 overflow-visible"
                aria-hidden="true"
              >
                <motion.path
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 0.88, d: path }}
                  transition={{
                    pathLength: { duration: 0.8, delay: cardIdx * 0.08 },
                    d: { duration: 0.9, ease: "easeInOut" },
                  }}
                  fill="none"
                  stroke={m.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <motion.circle
                  cx={last.x}
                  cy={last.y}
                  r="3"
                  fill={m.color}
                  animate={
                    prefersReduced
                      ? undefined
                      : { scale: [1, 1.45, 1], opacity: [0.95, 0.55, 0.95] }
                  }
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: cardIdx * 0.25,
                  }}
                />
              </svg>
            </div>
          </PrismaticCard>
        );
      })}
    </section>
  );
}
