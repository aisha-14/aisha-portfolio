"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Activity, Layers } from "lucide-react";
import { LENSES, type LensId } from "@/lib/lenses";
import { usePortfolio } from "./PortfolioProvider";

const DECK_MODES: LensId[] = ["fullstack", "java", "data", "enterprise"];

function buildSmoothPath(values: number[], width: number, height: number, pad = 10) {
  const max = 100;
  const min = 10;
  const span = max - min;
  const stepX = (width - pad * 2) / (values.length - 1);

  const pts = values.map((v, i) => ({
    x: pad + i * stepX,
    y: height - pad - ((Math.max(min, Math.min(max, v)) - min) / span) * (height - pad * 2.1),
  }));

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx.toFixed(1)} ${p0.y.toFixed(1)}, ${cx.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }

  const area = `${d} L ${pts[pts.length - 1].x.toFixed(1)} ${height} L ${pts[0].x.toFixed(1)} ${height} Z`;
  const last = pts[pts.length - 1];
  return { line: d, area, last };
}

export function HeroSpatialDeck() {
  const { displayLens, setLens } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const deckMode: LensId = DECK_MODES.includes(displayLens) ? displayLens : "fullstack";

  // Continuous living telemetry tick so graphs breathe dynamically in real time
  useEffect(() => {
    if (prefersReduced || paused) return;
    const id = window.setInterval(() => {
      setPhase((p) => (p + 1) % 360);
    }, 900);
    return () => window.clearInterval(id);
  }, [paused, prefersReduced]);

  // Subtle 3D perspective tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 220,
    damping: 26,
  });

  const cfg = LENSES[deckMode];

  const dynamicSeries = useMemo(() => {
    if (prefersReduced) return cfg.deckSeries;
    return cfg.deckSeries.map((val, idx) => {
      const wave = Math.sin(phase * 0.65 + idx * 0.85) * 4.5;
      const harmonic = Math.cos(phase * 0.4 + idx * 1.1) * 2.5;
      return Math.max(16, Math.min(97, val + wave + harmonic));
    });
  }, [cfg.deckSeries, phase, prefersReduced]);

  const dynamicBars = useMemo(() => {
    if (prefersReduced) return cfg.deckBars;
    return cfg.deckBars.map((val, idx) => {
      const delta = Math.sin(phase * 0.75 + idx * 0.95) * 10;
      return Math.max(22, Math.min(96, val + delta));
    });
  }, [cfg.deckBars, phase, prefersReduced]);

  const chart = buildSmoothPath(dynamicSeries, 320, 108, 10);

  return (
    <div
      className="relative"
      style={{ perspective: 1100 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        mx.set(0);
        my.set(0);
      }}
      onMouseMove={(e) => {
        const rect = cardRef.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
    >
      {/* Ambient soft halo behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[36px] blur-2xl opacity-55 transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 25% 20%, ${cfg.primary}30, transparent 60%), radial-gradient(circle at 80% 80%, ${cfg.secondary}30, transparent 60%)`,
        }}
      />

      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-[26px] border border-[#E9E9EE] bg-white/88 p-5 backdrop-blur-2xl shadow-[0_24px_60px_-24px_rgba(17,17,21,0.16),inset_0_1px_0_rgba(255,255,255,0.96)]"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm transition-all duration-500"
              style={{
                background: `linear-gradient(135deg, ${cfg.primary}, ${cfg.secondary})`,
              }}
            >
              <Layers className="h-4 w-4" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <div className="truncate text-[13.5px] font-bold tracking-[-0.02em] text-[#111115]">
                {cfg.label} Snapshot
              </div>
              <div className="truncate font-mono text-[10.5px] text-[#7A7A86]">
                {cfg.deckSubtitle}
              </div>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-2.5 py-1 font-mono text-[10.5px] font-medium text-emerald-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Live
          </span>
        </div>

        {/* Micro-chart container */}
        <div
          className={`mt-4 rounded-[18px] border border-[#E9E9EE]/80 bg-gradient-to-br ${cfg.softBg} p-3.5 transition-colors duration-500`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[#666672] mb-1.5">
            <span className="inline-flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5" style={{ color: cfg.primary }} />
              <span>Track Profile</span>
            </span>
            <span>{cfg.paletteLabel}</span>
          </div>

          <div className="grid grid-cols-12 items-end gap-2.5">
            {/* Dynamic animated area curve */}
            <div className="col-span-8">
              <svg
                viewBox="0 0 320 108"
                className="h-[88px] w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`deck-area-${deckMode}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={cfg.primary} stopOpacity="0.34" />
                    <stop offset="100%" stopColor={cfg.secondary} stopOpacity="0.02" />
                  </linearGradient>
                  <linearGradient id={`deck-line-${deckMode}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={cfg.primary} />
                    <stop offset="100%" stopColor={cfg.secondary} />
                  </linearGradient>
                </defs>
                {/* Delicate horizontal guide lines */}
                <g stroke="rgba(17,17,21,0.06)" strokeDasharray="3 4" strokeWidth="1">
                  <line x1="8" y1="28" x2="312" y2="28" />
                  <line x1="8" y1="58" x2="312" y2="58" />
                  <line x1="8" y1="88" x2="312" y2="88" />
                </g>
                <motion.path
                  animate={{ d: chart.area }}
                  transition={{ duration: 0.85, ease: "easeInOut" }}
                  fill={`url(#deck-area-${deckMode})`}
                />
                <motion.path
                  animate={{ d: chart.line }}
                  transition={{ duration: 0.85, ease: "easeInOut" }}
                  fill="none"
                  stroke={`url(#deck-line-${deckMode})`}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <motion.circle
                  animate={{ cx: chart.last.x, cy: chart.last.y }}
                  transition={{ duration: 0.85, ease: "easeInOut" }}
                  r="9"
                  fill={cfg.secondary}
                  opacity="0.2"
                />
                <motion.circle
                  animate={{ cx: chart.last.x, cy: chart.last.y }}
                  transition={{ duration: 0.85, ease: "easeInOut" }}
                  r="4.5"
                  fill="#ffffff"
                  stroke={cfg.secondary}
                  strokeWidth="2.4"
                />
              </svg>
            </div>

            {/* Dynamic animated vertical micro-bars */}
            <div className="col-span-4 flex h-[76px] items-end justify-between gap-1 pb-1.5">
              {dynamicBars.map((val, i) => (
                <motion.div
                  key={`bar-${i}`}
                  animate={{ height: `${val}%` }}
                  transition={{ duration: 0.78, ease: "easeInOut" }}
                  className="w-full rounded-full opacity-90"
                  style={{
                    background:
                      i % 2 === 0
                        ? `linear-gradient(180deg, ${cfg.primary}, ${cfg.secondary})`
                        : `linear-gradient(180deg, ${cfg.secondary}, ${cfg.accent})`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 3 Verified KPI mini-boxes */}
        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          {cfg.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#E9E9EE] bg-[#FAFAFC]/90 px-3 py-2.5"
            >
              <div className="font-mono text-[9.5px] font-medium uppercase tracking-[0.08em] text-[#8E8E9A]">
                {kpi.label}
              </div>
              <div className="mt-0.5 truncate font-mono text-[13.5px] font-semibold tracking-tight text-[#111115] tabular-nums">
                {kpi.value}
              </div>
              <div className="truncate text-[10.5px] text-[#7A7A86]">{kpi.sub}</div>
            </div>
          ))}
        </div>

        {/* 4 Clickable mode tabs synced with displayLens */}
        <div className="mt-4 grid grid-cols-4 gap-1 rounded-full border border-[#E9E9EE] bg-[#F5F5F8] p-1">
          {DECK_MODES.map((modeId) => {
            const m = LENSES[modeId];
            const active = deckMode === modeId;
            return (
              <button
                key={modeId}
                type="button"
                onClick={() => setLens(modeId)}
                className={`relative rounded-full px-1.5 py-1.5 text-[10.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active ? "text-white" : "text-[#666672] hover:text-[#111115]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="spatial-deck-tab"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-full shadow-sm"
                    style={{
                      background: `linear-gradient(110deg, ${m.primary}, ${m.secondary})`,
                    }}
                  />
                )}
                <span className="relative z-10">{m.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
