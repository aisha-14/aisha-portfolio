"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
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

function buildStepPath(values: number[], width: number, height: number, pad = 10) {
  const max = 100;
  const min = 12;
  const span = max - min;
  const stepX = (width - pad * 2) / (values.length - 1);

  const pts = values.map((v, i) => ({
    x: pad + i * stepX,
    y: height - pad - ((Math.max(min, Math.min(max, v)) - min) / span) * (height - pad * 2.1),
  }));

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const next = pts[i + 1];
    d += ` H ${next.x.toFixed(1)} V ${next.y.toFixed(1)}`;
  }
  const area = `${d} L ${pts[pts.length - 1].x.toFixed(1)} ${height} L ${pts[0].x.toFixed(1)} ${height} Z`;
  return { line: d, area, pts };
}

const DATA_BASE_POINTS = [
  { x: 26, y: 74, r: 4.5, cluster: 0 },
  { x: 44, y: 58, r: 6, cluster: 0 },
  { x: 64, y: 66, r: 4, cluster: 0 },
  { x: 86, y: 42, r: 5.5, cluster: 1 },
  { x: 108, y: 52, r: 4.5, cluster: 1 },
  { x: 124, y: 30, r: 6.5, cluster: 1 },
  { x: 146, y: 44, r: 4, cluster: 1 },
  { x: 164, y: 24, r: 5, cluster: 2 },
  { x: 184, y: 38, r: 5.5, cluster: 2 },
  { x: 202, y: 22, r: 4.5, cluster: 2 },
];

const ENTERPRISE_ROWS = [
  { label: "DDIC", base: 86, alt: 14 },
  { label: "SQL", base: 74, alt: 18 },
  { label: "UAT", base: 82, alt: 12 },
  { label: "RCA", base: 68, alt: 22 },
];

const CHART_BADGES: Record<LensId, string> = {
  all: "Area & Bars",
  fullstack: "Area & Bars",
  java: "Step & Matrix",
  data: "Scatter & Rings",
  enterprise: "Pipeline Flow",
};

export function HeroSpatialDeck() {
  const { displayLens, setLens } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const deckMode: LensId = DECK_MODES.includes(displayLens) ? displayLens : "fullstack";

  // Continuous living telemetry tick so every graph breathes dynamically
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

  const areaChart = buildSmoothPath(dynamicSeries, 224, 96, 8);
  const stepChart = buildStepPath(dynamicSeries.slice(0, 8), 216, 96, 8);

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

        {/* Dynamic visualization container — 4 distinct chart types */}
        <div
          className={`mt-4 rounded-[18px] border border-[#E9E9EE]/80 bg-gradient-to-br ${cfg.softBg} p-3.5 transition-colors duration-500`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-[#666672] mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5" style={{ color: cfg.primary }} />
              <span>{CHART_BADGES[deckMode]}</span>
            </span>
            <span>{cfg.paletteLabel}</span>
          </div>

          <div className="h-[96px] w-full">
            <AnimatePresence mode="wait">
              {deckMode === "fullstack" && (
                /* 1. FULL-STACK: Smooth Area Curve + Vertical Pill Bars */
                <motion.div
                  key="chart-fullstack"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid h-full grid-cols-12 items-end gap-2.5"
                >
                  <div className="col-span-8 h-full">
                    <svg viewBox="0 0 224 96" className="h-full w-full overflow-visible" aria-hidden="true">
                      <defs>
                        <linearGradient id="fs-area" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={cfg.primary} stopOpacity="0.34" />
                          <stop offset="100%" stopColor={cfg.secondary} stopOpacity="0.02" />
                        </linearGradient>
                        <linearGradient id="fs-line" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor={cfg.primary} />
                          <stop offset="100%" stopColor={cfg.secondary} />
                        </linearGradient>
                      </defs>
                      <g stroke="rgba(17,17,21,0.06)" strokeDasharray="3 4" strokeWidth="1">
                        <line x1="6" y1="22" x2="218" y2="22" />
                        <line x1="6" y1="50" x2="218" y2="50" />
                        <line x1="6" y1="78" x2="218" y2="78" />
                      </g>
                      <motion.path
                        animate={{ d: areaChart.area }}
                        transition={{ duration: 0.85, ease: "easeInOut" }}
                        fill="url(#fs-area)"
                      />
                      <motion.path
                        animate={{ d: areaChart.line }}
                        transition={{ duration: 0.85, ease: "easeInOut" }}
                        fill="none"
                        stroke="url(#fs-line)"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      <motion.circle
                        animate={{ cx: areaChart.last.x, cy: areaChart.last.y }}
                        transition={{ duration: 0.85, ease: "easeInOut" }}
                        r="8"
                        fill={cfg.secondary}
                        opacity="0.22"
                      />
                      <motion.circle
                        animate={{ cx: areaChart.last.x, cy: areaChart.last.y }}
                        transition={{ duration: 0.85, ease: "easeInOut" }}
                        r="4"
                        fill="#ffffff"
                        stroke={cfg.secondary}
                        strokeWidth="2.2"
                      />
                    </svg>
                  </div>
                  <div className="col-span-4 flex h-[80px] items-end justify-between gap-1 pb-1">
                    {dynamicBars.map((val, i) => (
                      <motion.div
                        key={`fs-bar-${i}`}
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
                </motion.div>
              )}

              {deckMode === "java" && (
                /* 2. JAVA / BACKEND: Orthogonal Step-Line + Segmented Equalizer Matrix */
                <motion.div
                  key="chart-java"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid h-full grid-cols-12 items-center gap-3"
                >
                  <div className="col-span-8 h-full">
                    <svg viewBox="0 0 216 96" className="h-full w-full overflow-visible" aria-hidden="true">
                      <defs>
                        <linearGradient id="java-area" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={cfg.primary} stopOpacity="0.28" />
                          <stop offset="100%" stopColor={cfg.secondary} stopOpacity="0.02" />
                        </linearGradient>
                        <linearGradient id="java-line" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor={cfg.primary} />
                          <stop offset="100%" stopColor={cfg.secondary} />
                        </linearGradient>
                      </defs>
                      <g stroke="rgba(17,17,21,0.06)" strokeWidth="1">
                        <line x1="6" y1="24" x2="210" y2="24" />
                        <line x1="6" y1="50" x2="210" y2="50" />
                        <line x1="6" y1="76" x2="210" y2="76" />
                        <line x1="56" y1="10" x2="56" y2="88" strokeDasharray="2 3" />
                        <line x1="112" y1="10" x2="112" y2="88" strokeDasharray="2 3" />
                        <line x1="168" y1="10" x2="168" y2="88" strokeDasharray="2 3" />
                      </g>
                      <motion.path
                        animate={{ d: stepChart.area }}
                        transition={{ duration: 0.75, ease: "easeInOut" }}
                        fill="url(#java-area)"
                      />
                      <motion.path
                        animate={{ d: stepChart.line }}
                        transition={{ duration: 0.75, ease: "easeInOut" }}
                        fill="none"
                        stroke="url(#java-line)"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                      {stepChart.pts.map((pt, i) => (
                        <motion.rect
                          key={`step-node-${i}`}
                          animate={{ x: pt.x - 2.5, y: pt.y - 2.5 }}
                          transition={{ duration: 0.75, ease: "easeInOut" }}
                          width="5"
                          height="5"
                          rx="1.2"
                          fill="#ffffff"
                          stroke={i % 2 === 0 ? cfg.primary : cfg.secondary}
                          strokeWidth="1.8"
                        />
                      ))}
                    </svg>
                  </div>
                  {/* 5-column segmented equalizer blocks */}
                  <div className="col-span-4 grid h-[82px] grid-cols-5 items-end gap-1.5 pb-1">
                    {Array.from({ length: 5 }).map((_, colIdx) => {
                      const raw = prefersReduced
                        ? 4 + (colIdx % 2)
                        : Math.max(
                            2,
                            Math.min(
                              6,
                              Math.round(3.5 + Math.sin(phase * 0.8 + colIdx * 1.1) * 2.2)
                            )
                          );
                      return (
                        <div key={`eq-col-${colIdx}`} className="flex flex-col-reverse gap-1">
                          {Array.from({ length: 6 }).map((__, rowIdx) => {
                            const lit = rowIdx < raw;
                            return (
                              <div
                                key={`eq-cell-${colIdx}-${rowIdx}`}
                                className="h-[9px] w-full rounded-[3px] transition-all duration-500"
                                style={{
                                  backgroundColor: !lit
                                    ? "rgba(79,70,229,0.10)"
                                    : rowIdx >= 4
                                      ? cfg.secondary
                                      : cfg.primary,
                                  opacity: lit ? 0.88 : 0.45,
                                }}
                              />
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {deckMode === "data" && (
                /* 3. DATA & ML: Animated Cluster Scatter Plot + Concentric Radial Precision Rings */
                <motion.div
                  key="chart-data"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid h-full grid-cols-12 items-center gap-2"
                >
                  <div className="col-span-7 h-full">
                    <svg viewBox="0 0 220 96" className="h-full w-full overflow-visible" aria-hidden="true">
                      <g stroke="rgba(5,150,105,0.10)" strokeWidth="1" strokeDasharray="3 4">
                        <line x1="12" y1="84" x2="212" y2="84" />
                        <line x1="12" y1="12" x2="12" y2="84" />
                        <line x1="12" y1="84" x2="210" y2="16" stroke="rgba(14,165,233,0.32)" strokeWidth="1.4" />
                      </g>
                      {/* Pulsing cluster halo */}
                      <motion.circle
                        cx="116"
                        cy="44"
                        r="26"
                        fill={cfg.primary}
                        animate={
                          prefersReduced
                            ? { opacity: 0.08 }
                            : { scale: [0.92, 1.08, 0.92], opacity: [0.06, 0.14, 0.06] }
                        }
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                      {DATA_BASE_POINTS.map((p, i) => {
                        const dx = prefersReduced ? 0 : Math.sin(phase * 0.65 + i * 1.4) * 5;
                        const dy = prefersReduced ? 0 : Math.cos(phase * 0.55 + i * 1.1) * 4.5;
                        const color =
                          p.cluster === 0
                            ? cfg.primary
                            : p.cluster === 1
                              ? cfg.secondary
                              : cfg.accent;
                        return (
                          <motion.circle
                            key={`scatter-${i}`}
                            animate={{ cx: p.x + dx, cy: p.y + dy }}
                            transition={{ duration: 0.85, ease: "easeInOut" }}
                            r={p.r}
                            fill={color}
                            opacity="0.84"
                            stroke="#ffffff"
                            strokeWidth="1.4"
                          />
                        );
                      })}
                    </svg>
                  </div>

                  {/* Concentric radial progress rings */}
                  <div className="col-span-5 flex h-full items-center justify-center">
                    <svg viewBox="0 0 112 96" className="h-[92px] w-[108px]" aria-hidden="true">
                      {[
                        { r: 37, color: cfg.primary, base: 0.78, speed: 0.5 },
                        { r: 27, color: cfg.secondary, base: 0.64, speed: 0.7 },
                        { r: 17, color: cfg.accent, base: 0.84, speed: 0.9 },
                      ].map((ring, idx) => {
                        const circ = 2 * Math.PI * ring.r;
                        const pct = prefersReduced
                          ? ring.base
                          : Math.max(
                              0.4,
                              Math.min(
                                0.94,
                                ring.base + Math.sin(phase * ring.speed + idx * 1.5) * 0.1
                              )
                            );
                        return (
                          <g key={`ring-${idx}`} transform="rotate(-90 56 48)">
                            <circle
                              cx="56"
                              cy="48"
                              r={ring.r}
                              fill="none"
                              stroke="rgba(17,17,21,0.08)"
                              strokeWidth="6"
                            />
                            <motion.circle
                              cx="56"
                              cy="48"
                              r={ring.r}
                              fill="none"
                              stroke={ring.color}
                              strokeWidth="6"
                              strokeLinecap="round"
                              strokeDasharray={circ}
                              animate={{ strokeDashoffset: circ * (1 - pct) }}
                              transition={{ duration: 0.85, ease: "easeInOut" }}
                            />
                          </g>
                        );
                      })}
                      <circle cx="56" cy="48" r="4.5" fill={cfg.primary} opacity="0.88" />
                    </svg>
                  </div>
                </motion.div>
              )}

              {deckMode === "enterprise" && (
                /* 4. ENTERPRISE / SAP: Horizontal Stacked Pipeline Bars + Verification Node Chain */
                <motion.div
                  key="chart-enterprise"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid h-full grid-cols-12 items-center gap-3"
                >
                  <div className="col-span-8 flex flex-col justify-between gap-2 py-0.5">
                    {ENTERPRISE_ROWS.map((row, idx) => {
                      const mainW = prefersReduced
                        ? row.base
                        : Math.max(48, Math.min(84, row.base - 10 + Math.sin(phase * 0.65 + idx * 1.2) * 11));
                      const secW = Math.min(100 - mainW, row.alt);
                      return (
                        <div key={row.label} className="flex items-center gap-2">
                          <span className="w-8 shrink-0 font-mono text-[9.5px] font-semibold text-[#5C5C68]">
                            {row.label}
                          </span>
                          <div className="flex h-3.5 flex-1 overflow-hidden rounded-full bg-white/80 p-[1.5px] border border-[#E6E0EC]/80">
                            <motion.div
                              animate={{ width: `${mainW}%` }}
                              transition={{ duration: 0.8, ease: "easeInOut" }}
                              className="h-full rounded-l-full"
                              style={{
                                background: `linear-gradient(90deg, ${cfg.primary}, ${cfg.secondary})`,
                              }}
                            />
                            <motion.div
                              animate={{ width: `${secW}%` }}
                              transition={{ duration: 0.8, ease: "easeInOut" }}
                              className="h-full rounded-r-full opacity-55"
                              style={{ backgroundColor: cfg.accent }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Mini enterprise node verification flow */}
                  <div className="col-span-4 flex h-full items-center justify-center">
                    <svg viewBox="0 0 96 92" className="h-[88px] w-[96px]" aria-hidden="true">
                      <g stroke="rgba(147,51,234,0.28)" strokeWidth="2" fill="none">
                        <path d="M22,22 L74,22 L48,48 Z" />
                        <path d="M48,48 L22,74 L74,74 Z" />
                        <line x1="22" y1="22" x2="22" y2="74" strokeDasharray="3 3" />
                        <line x1="74" y1="22" x2="74" y2="74" strokeDasharray="3 3" />
                      </g>
                      {[
                        { cx: 22, cy: 22 },
                        { cx: 74, cy: 22 },
                        { cx: 48, cy: 48 },
                        { cx: 22, cy: 74 },
                        { cx: 74, cy: 74 },
                      ].map((n, idx) => {
                        const activeNode = !prefersReduced && phase % 5 === idx;
                        return (
                          <g key={`sap-node-${idx}`}>
                            {activeNode && (
                              <motion.circle
                                cx={n.cx}
                                cy={n.cy}
                                r="11"
                                fill={cfg.secondary}
                                initial={{ scale: 0.7, opacity: 0.4 }}
                                animate={{ scale: 1.25, opacity: 0 }}
                                transition={{ duration: 0.85 }}
                              />
                            )}
                            <circle
                              cx={n.cx}
                              cy={n.cy}
                              r={idx === 2 ? 7.5 : 6}
                              fill={activeNode ? cfg.secondary : idx === 2 ? cfg.primary : "#ffffff"}
                              stroke={idx % 2 === 0 ? cfg.primary : cfg.secondary}
                              strokeWidth="2.2"
                            />
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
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
