"use client";

import React, { useCallback, useRef } from "react";

interface PrismaticCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
  className?: string;
}

export function PrismaticCard({
  children,
  hoverable = true,
  className = "",
  onMouseMove,
  ...rest
}: PrismaticCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`studio-card prismatic-sheen ${hoverable ? "studio-card-hover" : ""} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
