export type LensId = "all" | "fullstack" | "java" | "data" | "enterprise";

export interface LensConfig {
  id: LensId;
  label: string;
  shortLabel: string;
  heroPhrase: string;
  roleTitle: string;
  deckSubtitle: string;
  paletteLabel: string;
  primary: string;
  secondary: string;
  accent: string;
  softBg: string;
  deckSeries: number[];
  deckBars: number[];
  kpis: { label: string; value: string; sub: string }[];
  highlightedSkillGroups: string[];
}

export const LENS_ORDER: LensId[] = [
  "all",
  "fullstack",
  "java",
  "data",
  "enterprise",
];

export const LENSES: Record<LensId, LensConfig> = {
  all: {
    id: "all",
    label: "All",
    shortLabel: "All",
    heroPhrase: "software & data systems.",
    roleTitle: "Software Engineer",
    deckSubtitle: "Cross-domain engineering snapshot",
    paletteLabel: "Violet · Cobalt · Rose",
    primary: "#7C3AED",
    secondary: "#2563EB",
    accent: "#F43F5E",
    softBg: "from-violet-50/90 via-blue-50/70 to-rose-50/80",
    deckSeries: [24, 38, 34, 52, 48, 66, 62, 79, 75, 92],
    deckBars: [38, 52, 44, 68, 56, 74, 86],
    kpis: [
      { label: "CGPA", value: "8.15", sub: "BEU · 2026" },
      { label: "STACK", value: "Java / Py", sub: "SQL & Web" },
      { label: "DOMAINS", value: "ML & Web", sub: "+ SAP ABAP" },
    ],
    highlightedSkillGroups: ["data-querying", "programming-web", "enterprise-sap", "core-cs", "tools-qa"],
  },
  fullstack: {
    id: "fullstack",
    label: "Full-Stack",
    shortLabel: "Full-Stack",
    heroPhrase: "reliable web applications.",
    roleTitle: "Full-Stack Engineer",
    deckSubtitle: "Frontend · REST APIs · MongoDB",
    paletteLabel: "Cobalt · Cyan",
    primary: "#2563EB",
    secondary: "#06B6D4",
    accent: "#38BDF8",
    softBg: "from-blue-50/90 via-sky-50/75 to-cyan-50/85",
    deckSeries: [30, 42, 46, 58, 55, 70, 74, 82, 86, 94],
    deckBars: [45, 62, 54, 72, 68, 82, 90],
    kpis: [
      { label: "API", value: "Live", sub: "Vercel HTTP" },
      { label: "DATA", value: "MongoDB", sub: "+ MySQL" },
      { label: "CLIENT", value: "JS / Next", sub: "Responsive" },
    ],
    highlightedSkillGroups: ["programming-web", "tools-qa"],
  },
  java: {
    id: "java",
    label: "Java / Backend",
    shortLabel: "Java",
    heroPhrase: "clean backend logic.",
    roleTitle: "Backend Engineer",
    deckSubtitle: "Java · Python · SQL · Core CS",
    paletteLabel: "Indigo · Amber",
    primary: "#4F46E5",
    secondary: "#D97706",
    accent: "#F59E0B",
    softBg: "from-indigo-50/90 via-slate-50/75 to-amber-50/85",
    deckSeries: [28, 36, 48, 50, 62, 60, 76, 78, 84, 90],
    deckBars: [52, 48, 66, 74, 62, 78, 88],
    kpis: [
      { label: "CORE", value: "DSA / OOP", sub: "DBMS & OS" },
      { label: "LANG", value: "Java / Py", sub: "SQL Joins" },
      { label: "TESTS", value: "pytest", sub: "UAT Ready" },
    ],
    highlightedSkillGroups: ["core-cs", "programming-web", "data-querying"],
  },
  data: {
    id: "data",
    label: "Data & ML",
    shortLabel: "Data & ML",
    heroPhrase: "audited data pipelines.",
    roleTitle: "Data & QA Engineer",
    deckSubtitle: "Python · SQL · Excel · Data QA",
    paletteLabel: "Emerald · Teal",
    primary: "#059669",
    secondary: "#0EA5E9",
    accent: "#14B8A6",
    softBg: "from-emerald-50/90 via-teal-50/75 to-sky-50/85",
    deckSeries: [22, 34, 42, 54, 64, 68, 72, 84, 88, 95],
    deckBars: [40, 58, 72, 64, 80, 76, 92],
    kpis: [
      { label: "QA OPS", value: "CVAT", sub: "Labelbox" },
      { label: "QUERY", value: "SQL / Py", sub: "Pandas" },
      { label: "EXCEL", value: "XLOOKUP", sub: "Pivot RCA" },
    ],
    highlightedSkillGroups: ["data-querying", "tools-qa"],
  },
  enterprise: {
    id: "enterprise",
    label: "Enterprise / SAP",
    shortLabel: "Enterprise",
    heroPhrase: "enterprise integrity flows.",
    roleTitle: "SAP & Systems Trainee",
    deckSubtitle: "SAP ABAP · DDIC · Open SQL · RCA",
    paletteLabel: "Orchid · Rose",
    primary: "#9333EA",
    secondary: "#E11D48",
    accent: "#EC4899",
    softBg: "from-purple-50/90 via-fuchsia-50/70 to-rose-50/85",
    deckSeries: [26, 39, 44, 53, 59, 66, 73, 81, 86, 91],
    deckBars: [48, 56, 62, 70, 74, 80, 84],
    kpis: [
      { label: "SAP", value: "ABAP", sub: "Open SQL" },
      { label: "SCHEMA", value: "DDIC", sub: "Integrity" },
      { label: "OPS", value: "RCA / UAT", sub: "SOP Docs" },
    ],
    highlightedSkillGroups: ["enterprise-sap", "data-querying", "tools-qa"],
  },
};

export function isValidLens(value: string | null | undefined): value is LensId {
  if (!value) return false;
  return LENS_ORDER.includes(value as LensId);
}

export function normalizeLens(value: string | null | undefined): LensId {
  if (!value) return "all";
  const lower = value.toLowerCase();
  if (lower === "web" || lower === "full-stack") return "fullstack";
  if (lower === "backend" || lower === "swe") return "java";
  if (lower === "ml" || lower === "analytics" || lower === "qa") return "data";
  if (lower === "sap") return "enterprise";
  return isValidLens(lower) ? lower : "all";
}
