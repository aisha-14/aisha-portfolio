"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  Suspense,
} from "react";
import { useSearchParams, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { type LensId, normalizeLens, LENSES } from "@/lib/lenses";
import { PROFILE } from "@/data/portfolio";

export interface ClientAssetFlags {
  hasPortrait: boolean;
  hasResume: boolean;
  hasFullStackResume: boolean;
}

interface PortfolioContextValue {
  lens: LensId;
  displayLens: LensId;
  setLens: (lens: LensId) => void;
  lensConfig: (typeof LENSES)[LensId];
  displayLensConfig: (typeof LENSES)[LensId];
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  resumeOpen: boolean;
  setResumeOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  copyText: (text: string, label?: string) => Promise<void>;
  copyTailoredLink: () => Promise<void>;
  assets: ClientAssetFlags;
  withLensHref: (href: string) => string;
}

const AUTO_CYCLE_LENSES: LensId[] = ["fullstack", "java", "data", "enterprise"];
const AUTO_CYCLE_MS = 2700;

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function LensUrlSync({ onSync }: { onSync: (lens: LensId) => void }) {
  const searchParams = useSearchParams();
  const lensParam = searchParams.get("lens");

  useEffect(() => {
    if (lensParam !== null) {
      onSync(normalizeLens(lensParam));
    }
  }, [lensParam, onSync]);

  return null;
}

export function PortfolioProvider({
  children,
  assets,
}: {
  children: React.ReactNode;
  assets: ClientAssetFlags;
}) {
  const pathname = usePathname();
  const [lens, setLensState] = useState<LensId>("all");
  const [cycleIndex, setCycleIndex] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const displayLens: LensId =
    lens === "all" ? AUTO_CYCLE_LENSES[cycleIndex] : lens;

  // Automatically rotate main heading view every 2.7s when on the default "all" view
  useEffect(() => {
    if (lens !== "all") return;
    const id = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % AUTO_CYCLE_LENSES.length);
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [lens]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Apply active visual lens to <html> dataset for CSS custom property transitions
  useEffect(() => {
    if (displayLens === "all") {
      document.documentElement.removeAttribute("data-lens");
    } else {
      document.documentElement.setAttribute("data-lens", displayLens);
    }
  }, [displayLens]);

  // Keyboard shortcut for Command Palette (separate from search query state)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setResumeOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setLens = useCallback((nextLens: LensId) => {
    setLensState(nextLens);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (nextLens === "all") {
        url.searchParams.delete("lens");
      } else {
        url.searchParams.set("lens", nextLens);
      }
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  const copyText = useCallback(
    async (text: string, label?: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label ?? `Copied ${text}`);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(label ?? `Copied ${text}`);
      }
    },
    [showToast]
  );

  const copyTailoredLink = useCallback(async () => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://aisha-hassan.vercel.app";
    const suffix = lens === "all" ? "" : `?lens=${lens}`;
    const url = `${origin}${pathname}${suffix}`;
    await copyText(url, `Copied ${LENSES[lens].shortLabel} link`);
  }, [copyText, lens, pathname]);

  const withLensHref = useCallback(
    (href: string) => {
      if (lens === "all" || href.startsWith("http") || href.startsWith("mailto:")) {
        return href;
      }
      const sep = href.includes("?") ? "&" : "?";
      return `${href}${sep}lens=${lens}`;
    },
    [lens]
  );

  const value = useMemo<PortfolioContextValue>(
    () => ({
      lens,
      displayLens,
      setLens,
      lensConfig: LENSES[lens],
      displayLensConfig: LENSES[displayLens],
      commandOpen,
      setCommandOpen,
      resumeOpen,
      setResumeOpen,
      showToast,
      copyText,
      copyTailoredLink,
      assets,
      withLensHref,
    }),
    [
      lens,
      displayLens,
      setLens,
      commandOpen,
      resumeOpen,
      showToast,
      copyText,
      copyTailoredLink,
      assets,
      withLensHref,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      <Suspense fallback={null}>
        <LensUrlSync onSync={setLensState} />
      </Suspense>

      {/* Ambient prismatic aurora canvas */}
      <div className="aurora-canvas" aria-hidden="true">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>

      {children}

      {/* Minimal frosted toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 flex items-center gap-2 rounded-full border border-[#E9E9EE] bg-white/95 px-4 py-2 text-[13px] font-medium text-[#111115] shadow-[0_14px_34px_-12px_rgba(17,17,21,0.18)] backdrop-blur-xl"
            role="status"
            aria-live="polite"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <span>{toast}</span>
            <span className="sr-only">{PROFILE.name} notification</span>
          </motion.div>
        )}
      </AnimatePresence>
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
