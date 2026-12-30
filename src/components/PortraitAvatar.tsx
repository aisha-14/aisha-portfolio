"use client";

import Image from "next/image";
import { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

interface PortraitAvatarProps {
  sizeClass?: string;
  className?: string;
  priority?: boolean;
  alt?: string;
}

export function PortraitAvatar({
  sizeClass = "h-11 w-11",
  className = "",
  priority = false,
  alt = `${PROFILE.name} portrait`,
}: PortraitAvatarProps) {
  const { assets } = usePortfolio();
  const [failed, setFailed] = useState(false);

  if (!assets.hasPortrait || failed) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#111115] font-mono text-xs font-semibold tracking-tight text-white shadow-sm ${sizeClass} ${className}`}
        aria-label={alt}
      >
        {PROFILE.monogram}
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-full ring-2 ring-white shadow-[0_8px_22px_-8px_rgba(17,17,21,0.28)] ${sizeClass} ${className}`}
    >
      <Image
        src="/images/portrait.jpg"
        alt={alt}
        fill
        sizes="(max-width: 768px) 160px, 240px"
        priority={priority}
        onError={() => setFailed(true)}
        className="object-cover object-[50%_20%]"
      />
    </span>
  );
}
