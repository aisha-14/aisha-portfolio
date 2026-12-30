"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { PrismaticCard } from "./PrismaticCard";

export function LocationClockCard() {
  const [timeStr, setTimeStr] = useState<string>("--:--:-- IST");

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: PROFILE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());
      setTimeStr(`${formatted.toUpperCase()} IST`);
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <PrismaticCard className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8E8E9A]">
          Location
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#52525C] tabular-nums">
          {timeStr}
        </span>
      </div>

      {/* Stylized pastel cartographic SVG map centered on Bengaluru — all labels safely inset */}
      <div className="relative mt-4 flex-1 overflow-hidden rounded-[18px] border border-[#E6E6EE] bg-[#F2F5FA] min-h-[168px]">
        <svg
          viewBox="0 0 320 180"
          className="h-full w-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Stylized map centered on Bengaluru, India"
        >
          <defs>
            <linearGradient id="map-water" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#EDE9FE" />
            </linearGradient>
          </defs>

          {/* Soft terrain base */}
          <rect width="320" height="180" fill="#F4F6FA" />

          {/* Green parks */}
          <path
            d="M28,24 C66,18 92,38 82,66 C70,92 38,84 22,58 Z"
            fill="#DCFCE7"
            opacity="0.72"
          />
          <path
            d="M214,18 C258,12 288,32 280,60 C272,82 232,76 216,52 Z"
            fill="#DCFCE7"
            opacity="0.58"
          />
          {/* Water bodies (Ulsoor / Bellandur stylized) */}
          <path
            d="M216,88 C240,80 274,88 282,110 C288,126 254,132 224,122 Z"
            fill="url(#map-water)"
            opacity="0.9"
          />
          <path
            d="M36,104 C62,98 84,112 78,132 C72,148 42,144 30,126 Z"
            fill="url(#map-water)"
            opacity="0.75"
          />

          {/* Road grid */}
          <g stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M0,48 Q110,58 160,82 T320,70" />
            <path d="M0,118 Q105,102 160,82 T320,124" />
            <path d="M98,0 Q122,52 160,82 T212,180" />
            <path d="M226,0 Q204,48 160,82 T106,180" />
          </g>
          <g stroke="#DDE3EE" strokeWidth="1.2" fill="none" strokeDasharray="3 4">
            <path d="M18,76 L302,94" />
            <path d="M158,12 L162,168" />
          </g>

          {/* Safely inset labels (padding >= 24px from edges, clear of bottom pill) */}
          <text
            x="42"
            y="46"
            fill="#6B7A8C"
            fontSize="8.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fontWeight="500"
            letterSpacing="0.06em"
          >
            MALLESWARAM
          </text>
          <text
            x="212"
            y="42"
            fill="#6B7A8C"
            fontSize="8.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fontWeight="500"
            letterSpacing="0.06em"
          >
            INDIRANAGAR
          </text>
          <text
            x="218"
            y="108"
            fill="#5D7B93"
            fontSize="8"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fontWeight="500"
            letterSpacing="0.05em"
          >
            BELLANDUR
          </text>
          <text
            x="38"
            y="124"
            fill="#6B7A8C"
            fontSize="8"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fontWeight="500"
            letterSpacing="0.05em"
          >
            JAYANAGAR
          </text>

          {/* Center pulsing radar rings + pin */}
          <circle
            cx="160"
            cy="82"
            r="10"
            fill="var(--lens-a)"
            opacity="0.24"
            className="radar-ring"
          />
          <circle
            cx="160"
            cy="82"
            r="10"
            fill="var(--lens-b)"
            opacity="0.22"
            className="radar-ring radar-ring-delay"
          />
          <circle cx="160" cy="82" r="9" fill="#FFFFFF" opacity="0.95" />
          <circle cx="160" cy="82" r="5" fill="var(--lens-a)" />
        </svg>

        {/* Bottom inset coordinates pill — positioned cleanly over clear space */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 rounded-full border border-white/95 bg-white/90 px-3 py-1.5 backdrop-blur-md shadow-[0_6px_18px_-8px_rgba(17,17,21,0.18)]">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#111115] truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--lens-a)" }} />
            <span className="truncate">{PROFILE.locationLabel}</span>
          </span>
          <span className="shrink-0 font-mono text-[9.5px] text-[#7A7A86] tabular-nums">
            {PROFILE.coordinates}
          </span>
        </div>
      </div>
    </PrismaticCard>
  );
}
