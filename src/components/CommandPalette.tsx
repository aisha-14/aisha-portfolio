"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  FileText,
  FolderOpen,
  Layers,
  Mail,
  Phone,
  Search,
  Sparkles,
  User,
  Briefcase,
  Home,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { LENS_ORDER, LENSES } from "@/lib/lenses";
import { usePortfolio } from "./PortfolioProvider";

interface CommandItem {
  id: string;
  group: "Pages" | "Case Studies" | "Role Lenses" | "Actions";
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  keywords: string;
  action: () => void;
}

export function CommandPalette() {
  const { commandOpen } = usePortfolio();

  return (
    <AnimatePresence>
      {commandOpen && <CommandPaletteInner key="palette-open" />}
    </AnimatePresence>
  );
}

function CommandPaletteInner() {
  const router = useRouter();
  const {
    commandOpen,
    setCommandOpen,
    setLens,
    setResumeOpen,
    copyText,
    withLensHref,
  } = usePortfolio();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when palette mounts
  useEffect(() => {
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(t);
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const close = () => setCommandOpen(false);
    const navItems: CommandItem[] = [
      {
        id: "nav-home",
        group: "Pages",
        label: "Home",
        subtitle: "Overview, telemetry deck & selected work",
        icon: <Home className="h-4 w-4" />,
        keywords: "home overview start",
        action: () => {
          router.push(withLensHref("/"));
          close();
        },
      },
      {
        id: "nav-work",
        group: "Pages",
        label: "Work Archive",
        subtitle: "All 6 engineering projects & case studies",
        icon: <FolderOpen className="h-4 w-4" />,
        keywords: "work projects archive case studies",
        action: () => {
          router.push(withLensHref("/work"));
          close();
        },
      },
      {
        id: "nav-exp",
        group: "Pages",
        label: "Experience & Skills",
        subtitle: "Internships, education, certifications & matrix",
        icon: <Briefcase className="h-4 w-4" />,
        keywords: "experience internships education skills certifications sap internbee",
        action: () => {
          router.push(withLensHref("/experience"));
          close();
        },
      },
      {
        id: "nav-about",
        group: "Pages",
        label: "About",
        subtitle: "Engineering background & focus areas",
        icon: <User className="h-4 w-4" />,
        keywords: "about bio story background",
        action: () => {
          router.push(withLensHref("/about"));
          close();
        },
      },
      {
        id: "nav-contact",
        group: "Pages",
        label: "Contact",
        subtitle: "Email, phone, links & message form",
        icon: <Mail className="h-4 w-4" />,
        keywords: "contact email phone hire message",
        action: () => {
          router.push(withLensHref("/contact"));
          close();
        },
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Case Studies",
      label: p.title,
      subtitle: `${p.category} · ${p.status}`,
      icon: <Layers className="h-4 w-4" />,
      keywords: `${p.title} ${p.category} ${p.stack.join(" ")} ${p.summary}`,
      action: () => {
        router.push(withLensHref(`/work/${p.slug}`));
        close();
      },
    }));

    const lensItems: CommandItem[] = LENS_ORDER.map((id) => ({
      id: `lens-${id}`,
      group: "Role Lenses",
      label: `Lens: ${LENSES[id].label}`,
      subtitle: LENSES[id].deckSubtitle,
      icon: <Sparkles className="h-4 w-4" />,
      keywords: `lens view filter ${LENSES[id].label} ${LENSES[id].roleTitle}`,
      action: () => {
        setLens(id);
        close();
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Resume Preview",
        subtitle: "View or download PDF editions",
        icon: <FileText className="h-4 w-4" />,
        keywords: "resume cv pdf download",
        action: () => {
          close();
          setResumeOpen(true);
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: "Copy Email Address",
        subtitle: PROFILE.email,
        icon: <Copy className="h-4 w-4" />,
        keywords: "copy email mail gmail",
        action: () => {
          copyText(PROFILE.email, `Copied ${PROFILE.email}`);
          close();
        },
      },
      {
        id: "act-copy-phone",
        group: "Actions",
        label: "Copy Phone Number",
        subtitle: PROFILE.phone,
        icon: <Phone className="h-4 w-4" />,
        keywords: "copy phone number call",
        action: () => {
          copyText(PROFILE.phone, `Copied ${PROFILE.phone}`);
          close();
        },
      },
    ];

    return [...navItems, ...projectItems, ...lensItems, ...actionItems];
  }, [copyText, router, setCommandOpen, setLens, setResumeOpen, withLensHref]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.keywords.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  // Separate effect for arrow/enter navigation inside the open modal
  useEffect(() => {
    if (!commandOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, commandOpen, filtered]);

  let flatCursor = 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      className="fixed inset-0 z-[80] flex items-start justify-center bg-[#111115]/20 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={() => setCommandOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[580px] overflow-hidden rounded-[24px] border border-[#E9E9EE] bg-white/95 shadow-[0_28px_70px_-20px_rgba(17,17,21,0.28)] backdrop-blur-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-[#E9E9EE] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#8E8E9A] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to a page, case study, lens, or action..."
                className="w-full bg-transparent text-[14px] text-[#111115] placeholder:text-[#9A9AA4] outline-none"
                aria-label="Search commands"
              />
              <kbd className="rounded-md bg-[#F3F3F7] px-1.5 py-0.5 font-mono text-[10px] text-[#7A7A86]">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[380px] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-[13px] text-[#7A7A86]">
                  No matches found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map(([group, groupItems]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#9A9AA4]">
                      {group}
                    </div>
                    {groupItems.map((item) => {
                      const idx = flatCursor++;
                      const isSelected = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.action}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                            isSelected ? "bg-[#F3F3F8] text-[#111115]" : "text-[#45454F]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                isSelected
                                  ? "border-[#111115]/10 bg-white text-[#111115] shadow-xs"
                                  : "border-[#E9E9EE] bg-[#F8F8FA] text-[#666672]"
                              }`}
                            >
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-[13.5px] font-medium text-[#111115]">
                                {item.label}
                              </div>
                              <div className="truncate text-[12px] text-[#7A7A86]">
                                {item.subtitle}
                              </div>
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                              isSelected ? "opacity-70 text-[#111115]" : "opacity-0"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#E9E9EE] bg-[#FAFAFC] px-4 py-2 font-mono text-[10.5px] text-[#8E8E9A]">
              <span>Navigate with ↑ ↓ · Select with ↵</span>
              <span>{filtered.length} results</span>
            </div>
          </motion.div>
    </motion.div>
  );
}
