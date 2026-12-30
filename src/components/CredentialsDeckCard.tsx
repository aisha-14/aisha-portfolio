"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Layers, Table2 } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { PrismaticCard } from "./PrismaticCard";

function renderCertIcon(name: CertificationItem["iconName"]) {
  if (name === "award") return <Award className="h-4 w-4" strokeWidth={2} />;
  if (name === "table") return <Table2 className="h-4 w-4" strokeWidth={2} />;
  return <Layers className="h-4 w-4" strokeWidth={2} />;
}

export function CredentialsDeckCard() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <PrismaticCard className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
          Core Credentials
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#7A7A86]">
          0{activeIdx + 1} / 0{CERTIFICATIONS.length}
        </span>
      </div>

      {/* Interactive fanned stack */}
      <div className="relative mt-4 flex flex-1 flex-col items-center justify-center min-h-[168px]">
        <div className="relative h-[142px] w-full max-w-[290px]">
          {CERTIFICATIONS.map((cert, i) => {
            const offset = (i - activeIdx + CERTIFICATIONS.length) % CERTIFICATIONS.length;
            const isFront = offset === 0;
            const rotate = offset === 0 ? 0 : offset === 1 ? 6 : -6;
            const translateY = offset === 0 ? 0 : offset === 1 ? 8 : 14;
            const translateX = offset === 0 ? 0 : offset === 1 ? 12 : -12;
            const scale = offset === 0 ? 1 : offset === 1 ? 0.94 : 0.89;
            const zIndex = CERTIFICATIONS.length - offset;

            return (
              <motion.button
                key={cert.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                animate={{
                  rotate,
                  x: translateX,
                  y: translateY,
                  scale,
                  opacity: isFront ? 1 : 0.92,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                style={{ zIndex }}
                className={`absolute inset-0 flex flex-col justify-between rounded-[20px] border border-white bg-gradient-to-br ${cert.softBg} p-4 text-left shadow-[0_14px_30px_-14px_rgba(17,17,21,0.18)] cursor-pointer`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${cert.accentGradient} text-white shadow-sm`}
                  >
                    {renderCertIcon(cert.iconName)}
                  </span>
                  <span className="rounded-full border border-white/90 bg-white/85 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#3B3B45]">
                    {cert.credential}
                  </span>
                </div>

                <div>
                  <h3 className="text-[13.5px] font-bold tracking-[-0.02em] text-[#111115] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10px] text-[#666672]">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Selector pills */}
      <div className="mt-3 flex items-center justify-center gap-1.5">
        {CERTIFICATIONS.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveIdx(i)}
            aria-label={`Show ${c.title}`}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              i === activeIdx ? "w-6 lens-gradient-bg" : "w-1.5 bg-[#D4D4DD] hover:bg-[#AEAEB9]"
            }`}
          />
        ))}
      </div>
    </PrismaticCard>
  );
}
