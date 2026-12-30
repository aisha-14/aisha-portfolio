"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, FileText, Menu, Search, X } from "lucide-react";
import { ENGINEERING_LINKS, PROFILE } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";

export function Navbar() {
  const pathname = usePathname();
  const { setCommandOpen, setResumeOpen, copyText, withLensHref } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 pt-3 pb-2">
        <nav
          aria-label="Primary"
          className="flex h-[56px] items-center justify-between gap-3 rounded-full border border-[#E9E9EE]/90 bg-white/75 px-3 sm:px-4 backdrop-blur-xl shadow-[0_8px_28px_-14px_rgba(17,17,21,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]"
        >
          {/* Left: Brand mark + Email copy pill */}
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href={withLensHref("/")}
              className="group flex items-center gap-2 rounded-full pl-1 pr-2 py-1 text-[#111115] transition-colors shrink-0"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111115] font-mono text-[11px] font-semibold text-white transition-transform group-hover:scale-105">
                {PROFILE.monogram}
              </span>
              <span className="text-[15px] font-bold tracking-[-0.03em]">
                {PROFILE.brandMark}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => copyText(PROFILE.email, `Copied ${PROFILE.email}`)}
              className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-[#E9E9EE] bg-[#F8F8FA]/90 px-2.5 py-1 font-mono text-[11px] text-[#5C5C68] transition-all hover:border-[#111115]/20 hover:bg-white hover:text-[#111115] cursor-pointer"
              title="Click to copy email"
            >
              <Copy className="h-3 w-3 opacity-70" strokeWidth={2} />
              <span className="truncate">{PROFILE.email}</span>
            </button>
          </div>

          {/* Center: Floating pill nav */}
          <div className="hidden lg:flex items-center gap-1 rounded-full border border-[#E9E9EE]/80 bg-[#F8F8FA]/80 p-1">
            {ENGINEERING_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={withLensHref(item.href)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                    active ? "text-[#111115]" : "text-[#666672] hover:text-[#111115]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-3px_rgba(17,17,21,0.12)] border border-[#E9E9EE]/80"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right: Command Palette + Resume + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#E9E9EE] bg-white/90 px-3 py-1.5 text-[12px] font-medium text-[#5C5C68] transition-all hover:border-[#111115]/20 hover:text-[#111115] cursor-pointer"
              aria-label="Open command palette"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={2} />
              <span className="hidden md:inline">Search</span>
              <kbd className="rounded bg-[#F1F1F5] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#666672]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#111115]/15 bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#111115] shadow-[0_1px_2px_rgba(17,17,21,0.04)] transition-all hover:border-[#111115]/35 hover:bg-[#111115] hover:text-white cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[#E9E9EE] bg-white text-[#111115] cursor-pointer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={2} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2} />
              )}
            </button>
          </div>
        </nav>

        {/* Responsive Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden mt-2 rounded-[22px] border border-[#E9E9EE] bg-white/95 p-3 backdrop-blur-xl shadow-[0_18px_40px_-16px_rgba(17,17,21,0.18)]"
            >
              <div className="grid grid-cols-1 gap-1">
                {ENGINEERING_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={withLensHref(item.href)}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-4 py-2.5 text-[14px] font-medium transition-colors ${
                        active
                          ? "bg-[#F3F3F7] text-[#111115]"
                          : "text-[#5C5C68] hover:bg-[#F8F8FA] hover:text-[#111115]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-2 pt-2 border-t border-[#E9E9EE] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    copyText(PROFILE.email, `Copied ${PROFILE.email}`);
                    setMobileOpen(false);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E9E9EE] bg-[#F8F8FA] px-3 py-2 font-mono text-[11px] text-[#5C5C68] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy email</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setCommandOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E9E9EE] bg-white px-3.5 py-2 text-[12px] font-medium text-[#111115] cursor-pointer"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>⌘K</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
