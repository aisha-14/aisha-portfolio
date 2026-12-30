"use client";

import { SPARKLINE_METRICS } from "@/data/portfolio";
import { PrismaticCard } from "./PrismaticCard";

function makeSparkPath(values: number[], width = 76, height = 26) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = Math.max(max - min, 0.5);
  const step = width / Math.max(values.length - 1, 1);

  const pts = values.map((v, i) => ({
    x: i * step,
    y: height - 3 - ((v - min) / span) * (height - 6),
  }));

  return pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
}

export function SparklineStrip() {
  return (
    <section
      aria-label="Verified profile snapshot"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
    >
      {SPARKLINE_METRICS.map((m) => {
        const d = makeSparkPath(m.points);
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
                <path
                  d={d}
                  fill="none"
                  stroke={m.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.82"
                />
              </svg>
            </div>
          </PrismaticCard>
        );
      })}
    </section>
  );
}
