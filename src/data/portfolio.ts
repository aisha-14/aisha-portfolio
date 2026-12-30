import type { LensId } from "@/lib/lenses";

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  category: string;
  status: "Live" | "Case Study" | "Workflow Study";
  statusColor: "emerald" | "indigo" | "amber" | "violet" | "sky";
  timeline: string;
  role: string;
  lenses: LensId[];
  primaryLens: Exclude<LensId, "all">;
  featured: boolean;
  coverImage: string;
  matGradient: string;
  pastelBg: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  mermaid: string;
  problem: string;
  approach: string[];
  highlights: { title: string; detail: string }[];
  outcomes: string[];
  metricsNote?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  shortCode: string;
  badgeGradient: string;
  role: string;
  type: "Internship" | "Training" | "Education";
  location: string;
  period: string;
  summary: string;
  impactPills: string[];
  lenses: LensId[];
  bullets: string[];
  tools: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credential: string;
  description: string;
  accentGradient: string;
  softBg: string;
  iconName: "award" | "table" | "layers";
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  dotClass: string;
  bgTint: string;
  lenses: LensId[];
  skills: string[];
}

export interface ProcessStep {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const PROFILE = {
  name: "Aisha Hassan",
  firstName: "Aisha",
  brandMark: "Aisha-H",
  monogram: "AH",
  degree: "B.Tech CSE",
  degreeFull: "Bachelor of Engineering in Computer Science and Engineering",
  college: "Maulana Azad College of Engineering and Technology (BEU)",
  collegeShort: "MACET (BEU)",
  collegeLocation: "Patna, Bihar",
  graduation: "Oct 2022 – Jun 2026",
  cgpa: "8.15",
  cgpaScale: "10.0",
  availability: "Open to 2026 roles",
  city: "Bengaluru",
  country: "India",
  locationLabel: "Bengaluru, India",
  coordinates: "12.9716° N, 77.5946° E",
  timezone: "Asia/Kolkata",
  email: "iaishahassan14@gmail.com",
  phone: "+91-9608264228",
  phoneRaw: "9608264228",
  linkedin: "https://www.linkedin.com/in/aisha-hassan-184044283",
  linkedinHandle: "aisha-hassan-184044283",
  github: "https://github.com/aisha-14",
  githubHandle: "aisha-14",
  publicReposCount: 2,
  heroBio:
    "2026 Computer Science graduate building reliable web apps, audited data pipelines, and SAP enterprise workflows across Java, Python, SQL, and full-stack tooling.",
  aboutIntro:
    "I enjoy the intersection of clean software engineering and rigorous data quality — turning messy datasets, ambiguous workflows, and manual operational checks into calm, verifiable systems.",
  aboutParagraphs: [
    "My academic foundation comes from Maulana Azad College of Engineering and Technology (BEU), Patna, where I pursued a Bachelor's degree in Computer Science and Engineering (2022–2026, 8.15 CGPA) grounded in Data Structures, DBMS, OOP, and Operating Systems.",
    "Across three practical internships — SAP ABAP development at SEED Infotech (BIPARD Skill Park), Data Science at InternBee, and Web Development at Internshipwala Careers — I learned that durable systems depend on two habits: clear architecture and patient verification.",
    "Whether diagnosing case-sensitivity bugs in a Python job-feed API deployed on Vercel, auditing multi-table records with SQL and Excel, or validating enterprise schemas in SAP DDIC, I prioritize clarity, documentation, and measurable reliability over hype.",
  ],
  focusCard: {
    eyebrow: "FOCUS & LEARNING",
    title: "Data Integrity & Clean Systems",
    subtitle: "Continuous craft study — 2026",
    edition: "CORE NOTEBOOK",
    summary:
      "Designing reproducible validation checks, readable SQL/Python pipelines, and calm web interfaces grounded in real verification.",
    topics: ["SQL & Schema Design", "RCA & Incident Triage", "Full-Stack APIs"],
  },
  interests: [
    {
      title: "Visual Pattern Classification",
      detail: "Exploring structured labeling rubrics and edge-case analysis across image and dataset QA tasks.",
    },
    {
      title: "Structured Documentation",
      detail: "Writing concise SOPs, defect logs, and UAT test matrices that make team handoffs effortless.",
    },
    {
      title: "Spreadsheet Automation",
      detail: "Turning raw operational exports into clean Excel dashboards using XLOOKUP, Pivot Tables, and validation rules.",
    },
    {
      title: "Collaborative Problem Solving",
      detail: "NPTEL Silver Medalist in Soft Skill Development, focused on clear communication across engineering and business teams.",
    },
  ],
  resumes: {
    data: {
      label: "Data, SQL & Systems",
      filename: "Aisha_Hassan_Resume.pdf",
      path: "/resume/Aisha_Hassan_Resume.pdf",
      highlights: "InternBee · SEED Infotech · Enterprise DQ & RCA Monitor · Campus Tracker",
    },
    fullstack: {
      label: "Full-Stack & Web",
      filename: "Aisha_Hassan_FullStack_Resume.pdf",
      path: "/resume/Aisha_Hassan_FullStack_Resume.pdf",
      highlights: "SEED Infotech · Internshipwala Careers · Brew'n Bean · Campus Tracker",
    },
  },
};

export const SPARKLINE_METRICS = [
  {
    id: "cgpa",
    value: "8.15",
    label: "B.Tech CSE CGPA",
    sub: "MACET (BEU) · 2026",
    color: "#7C3AED",
    dotClass: "bg-violet-500",
    points: [7.6, 7.75, 7.8, 7.92, 8.0, 8.08, 8.15],
  },
  {
    id: "internships",
    value: "3",
    label: "Internships",
    sub: "SAP · Data · Web Dev",
    color: "#059669",
    dotClass: "bg-emerald-500",
    points: [0, 1, 1, 2, 2, 3, 3],
  },
  {
    id: "repos",
    value: "2",
    label: "Public GitHub Repos",
    sub: "github.com/aisha-14",
    color: "#2563EB",
    dotClass: "bg-blue-500",
    points: [0, 0, 1, 1, 1, 2, 2],
  },
  {
    id: "domains",
    value: "5",
    label: "Core Domains",
    sub: "Web · Data · SAP",
    color: "#D97706",
    dotClass: "bg-amber-500",
    points: [1, 2, 3, 3, 4, 4, 5],
  },
  {
    id: "credentials",
    value: "3",
    label: "Certifications",
    sub: "NPTEL Silver · Excel",
    color: "#E11D48",
    dotClass: "bg-rose-500",
    points: [0, 0, 1, 1, 2, 2, 3],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "seed-infotech",
    organization: "SEED Infotech - BIPARD Skill Park",
    shortCode: "SI",
    badgeGradient: "from-violet-600 via-purple-600 to-rose-500",
    role: "SAP ABAP Developer Trainee",
    type: "Internship",
    location: "Patna, Bihar",
    period: "Feb 2026 – Mar 2026",
    summary:
      "Validated enterprise datasets with SAP DDIC, Open SQL, and systematic root-cause debugging.",
    impactPills: ["Open SQL", "DDIC", "RCA & UAT"],
    lenses: ["all", "enterprise", "data", "java"],
    bullets: [
      "Analyzed and managed structured enterprise datasets using SAP Data Dictionary (DDIC) objects, Open SQL queries, and internal tables to validate data accuracy across business workflows.",
      "Documented technical specifications, test cases, troubleshooting procedures, and structured error logs adhering strictly to coding standards and compliance policies.",
      "Performed systematic debugging, data integrity checks, root-cause error analysis, and UAT validation across enterprise modules to reduce recurring processing defects.",
    ],
    tools: ["SAP ABAP", "DDIC", "Open SQL", "Internal Tables", "UAT", "Root Cause Analysis"],
  },
  {
    id: "internbee",
    organization: "InternBee",
    shortCode: "IB",
    badgeGradient: "from-emerald-500 via-teal-500 to-sky-500",
    role: "Data Science Intern",
    type: "Internship",
    location: "Patna, Bihar",
    period: "Dec 2024 – Jan 2025",
    summary:
      "Extracted, cleaned, and automated multi-table dataset validation with Python, SQL, and Excel.",
    impactPills: ["Python", "SQL QA", "Automation"],
    lenses: ["all", "data", "java"],
    bullets: [
      "Extracted, cleaned, and validated multi-table datasets using Python and SQL to identify missing records, anomalies, and data integrity issues.",
      "Prepared Excel and Python-based analytical reports to communicate operational metrics and actionable insights to technical and business stakeholders.",
      "Automated repetitive data validation processes using Python scripts, improving reporting consistency and reducing manual inspection effort.",
    ],
    tools: ["Python", "SQL", "Pandas", "Microsoft Excel", "Data Cleaning", "Reporting"],
  },
  {
    id: "internshipwala",
    organization: "Internshipwala Careers",
    shortCode: "IW",
    badgeGradient: "from-blue-600 via-sky-500 to-cyan-500",
    role: "Web Development Intern",
    type: "Internship",
    location: "Remote",
    period: "Dec 2023 – Jan 2024",
    summary:
      "Delivered responsive front-end modules, client-side validation, and API verification via Postman.",
    impactPills: ["Responsive UI", "Postman", "Git"],
    lenses: ["all", "fullstack"],
    bullets: [
      "Collaborated with cross-functional team members to execute project milestones on schedule, supporting front-end implementation, responsive layouts, and structured form data validation.",
      "Maintained organized project documentation and version-controlled codebases via Git and GitHub while verifying API data accuracy using Postman and Chrome DevTools.",
      "Standardized user input workflows and client-side validation routines to reduce manual entry errors and maintain consistent record quality across web modules.",
    ],
    tools: ["JavaScript (ES6+)", "HTML/CSS", "Git", "GitHub", "Postman", "Chrome DevTools"],
  },
];

export const EDUCATION: ExperienceItem = {
  id: "macet-beu",
  organization: "Maulana Azad College of Engineering and Technology (BEU)",
  shortCode: "MA",
  badgeGradient: "from-amber-500 via-orange-500 to-rose-500",
  role: "B.E. in Computer Science and Engineering",
  type: "Education",
  location: "Patna, Bihar",
  period: "Oct 2022 – Jun 2026",
  summary: "CGPA: 8.15 / 10.0 — Core CS foundations in DSA, DBMS, OOP, and Operating Systems.",
  impactPills: ["8.15 CGPA", "DSA", "DBMS"],
  lenses: ["all", "fullstack", "java", "data", "enterprise"],
  bullets: [
    "Completed undergraduate coursework in Data Structures & Algorithms, Database Management Systems (DBMS), Object-Oriented Programming (OOP), and Operating Systems.",
    "Applied theoretical foundations across database modeling, enterprise SAP ABAP workflows, REST API engineering, and data quality reporting projects.",
  ],
  tools: ["Java", "Python", "SQL", "DBMS", "DSA", "OOP", "Operating Systems"],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nptel-soft-skills",
    title: "NPTEL Soft Skill Development",
    issuer: "NPTEL · SWAYAM",
    date: "Sep 2025",
    credential: "Silver Medal",
    description:
      "Recognized for workplace communication, stakeholder presentation, team collaboration, and professional documentation standards.",
    accentGradient: "from-violet-600 to-indigo-600",
    softBg: "from-[#F4F2FF] via-[#F0EFFE] to-[#EEF2FF]",
    iconName: "award",
  },
  {
    id: "excel-micro-course",
    title: "AI-Powered Excel Micro Course",
    issuer: "SkillCourse",
    date: "May 2026",
    credential: "Completed",
    description:
      "Practical training in spreadsheet automation, formula optimization (XLOOKUP, Pivot Tables), data cleaning, and operational reporting workflows.",
    accentGradient: "from-emerald-600 to-teal-500",
    softBg: "from-[#ECFDF5] via-[#EFFCF9] to-[#F0F9FF]",
    iconName: "table",
  },
  {
    id: "sap-abap-training",
    title: "SAP ABAP & DDIC Enterprise Training",
    issuer: "SEED Infotech · BIPARD Skill Park",
    date: "Mar 2026",
    credential: "Trainee Certificate",
    description:
      "Hands-on enterprise dataset management with SAP Data Dictionary objects, Open SQL queries, internal tables, and root-cause debugging.",
    accentGradient: "from-rose-500 to-purple-600",
    softBg: "from-[#FFF1F2] via-[#FDF2F8] to-[#F5F3FF]",
    iconName: "layers",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "data-querying",
    title: "Data & Querying",
    subtitle: "Structured retrieval, cleaning & reporting",
    accent: "#059669",
    dotClass: "bg-emerald-500",
    bgTint: "from-emerald-50/70 to-teal-50/40",
    lenses: ["all", "data", "enterprise", "java"],
    skills: [
      "SQL (Joins & Aggregations)",
      "MySQL",
      "MongoDB",
      "SAP Open SQL",
      "Excel (Pivot Tables, XLOOKUP, VLOOKUP)",
      "Data Cleaning & Validation",
      "Pandas",
      "Operational Reporting",
    ],
  },
  {
    id: "programming-web",
    title: "Programming & Web",
    subtitle: "Backend services & responsive interfaces",
    accent: "#2563EB",
    dotClass: "bg-blue-600",
    bgTint: "from-blue-50/70 to-cyan-50/40",
    lenses: ["all", "fullstack", "java"],
    skills: [
      "Java",
      "Python",
      "JavaScript (ES6+)",
      "REST APIs & JSON",
      "Responsive HTML/CSS",
      "Process Automation",
      "Client-Side Validation",
      "Vercel Deployment",
    ],
  },
  {
    id: "enterprise-sap",
    title: "Enterprise & SAP",
    subtitle: "Schema integrity & structured ops",
    accent: "#9333EA",
    dotClass: "bg-purple-600",
    bgTint: "from-purple-50/70 to-rose-50/40",
    lenses: ["all", "enterprise"],
    skills: [
      "SAP ABAP",
      "SAP Data Dictionary (DDIC)",
      "Internal Tables",
      "Root Cause Analysis (RCA)",
      "Incident Triage",
      "UAT & Release Validation",
      "SOP Documentation",
    ],
  },
  {
    id: "core-cs",
    title: "Core Computer Science",
    subtitle: "Foundations from B.Tech CSE curriculum",
    accent: "#D97706",
    dotClass: "bg-amber-500",
    bgTint: "from-amber-50/70 to-orange-50/40",
    lenses: ["all", "java", "fullstack"],
    skills: [
      "Data Structures & Algorithms",
      "DBMS",
      "Object-Oriented Programming",
      "Operating Systems",
      "Schema Normalization",
    ],
  },
  {
    id: "tools-qa",
    title: "QA, ML Data Ops & Tools",
    subtitle: "Verification, collaboration & annotation workflows",
    accent: "#0EA5E9",
    dotClass: "bg-sky-500",
    bgTint: "from-sky-50/70 to-indigo-50/40",
    lenses: ["all", "data", "fullstack", "enterprise"],
    skills: [
      "Git & GitHub",
      "Postman",
      "Chrome DevTools",
      "Linux / Unix CLI",
      "VS Code",
      "pytest",
      "Labelbox",
      "CVAT",
      "Amazon SageMaker",
      "Issue Tracking",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "scope",
    number: "01",
    label: "Scope",
    title: "Define invariants & edge cases",
    description:
      "Map inputs, stakeholder expectations, and failure conditions before writing code or queries so nothing breaks quietly later.",
    deliverables: ["Data contract", "Edge-case checklist", "Success criteria"],
  },
  {
    id: "design",
    number: "02",
    label: "Design",
    title: "Structure clean schemas & flows",
    description:
      "Model normalized tables, deterministic API contracts, or clear UI hierarchies that stay readable under future updates.",
    deliverables: ["Schema layout", "API spec", "State flow"],
  },
  {
    id: "build",
    number: "03",
    label: "Build",
    title: "Implement small, readable modules",
    description:
      "Write minimal, well-named functions in Java, Python, SQL, or JavaScript with zero unnecessary runtime dependencies.",
    deliverables: ["Core logic", "Validation rules", "Clean commits"],
  },
  {
    id: "audit",
    number: "04",
    label: "Audit",
    title: "Verify integrity & root causes",
    description:
      "Run unit tests, Postman checks, duplicate scans, and UAT walkthroughs to isolate defects and prevent regressions.",
    deliverables: ["Unit tests", "RCA notes", "Defect log"],
  },
  {
    id: "ship",
    number: "05",
    label: "Ship",
    title: "Document & deploy cleanly",
    description:
      "Publish verified builds, concise SOP notes, and stakeholder-ready summaries so anyone can inspect or operate the system.",
    deliverables: ["Live checks", "SOP docs", "Release note"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "fresher-job-feed-api",
    title: "Fresher Job Feed & Search API",
    shortTitle: "Fresher Job Feed API",
    tagline: "Zero-dependency Python API cleaning & filtering 325 job records.",
    summary:
      "Diagnosed case-sensitivity, range-parsing, and deduplication bugs across 325 job postings, then shipped a tested GET /jobs serverless API on Vercel.",
    category: "Backend & Data API",
    status: "Live",
    statusColor: "emerald",
    timeline: "Dec 2026",
    role: "Backend Engineer",
    lenses: ["all", "java", "data", "fullstack"],
    primaryLens: "java",
    featured: true,
    coverImage: "/images/job-feed-cover.jpg",
    matGradient: "from-violet-200/80 via-blue-200/75 to-teal-200/80",
    pastelBg: "bg-indigo-50/75",
    stack: ["Python", "REST API", "Vercel", "pytest", "JSON"],
    githubUrl: "https://github.com/aisha-14/beep-hiring",
    liveUrl: "https://beep-hiring.vercel.app",
    liveLabel: "Live API",
    metricsNote: "Verified live HTTP 200 at beep-hiring.vercel.app/jobs",
    mermaid: `flowchart LR
  A["data/jobs.json (325 posts)"] --> B["normalize_city()"]
  B --> C["min_years() + is_fresher()"]
  C --> D["dedupe(company, title, city)"]
  D --> E["search(city, role_contains)"]
  E --> F["GET /jobs (Vercel Serverless)"]`,
    problem:
      "The starter fresher job feed silently dropped valid entry-level roles. Posts formatted like \"0-2 yrs\" or \"1-3 years\" were evaluated on the maximum number instead of the minimum, and city-alias deduplication was case-sensitive (missing \"Bangalore\" vs \"Bengaluru\").",
    approach: [
      "Kept all existing test assertions in tests/test_feed.py untouched while fixing normalize_city, min_years, and dedupe inside jobfeed/feed.py.",
      "Implemented composite lowercase deduplication keys built from trimmed company, title, and normalized city aliases.",
      "Added search(jobs, city=None, role_contains=None, fresher_only=True) returning JSON-ready records sorted newest first.",
      "Built a zero-dependency stdlib HTTP handler (jobfeed/server.py) wrapped for Vercel Python serverless execution (api/jobs.py).",
    ],
    highlights: [
      {
        title: "Case-insensitive alias normalization",
        detail: "Collapsed Bangalore/Bengaluru, Gurgaon/Gurugram, Delhi/New Delhi, and Navi Mumbai/Mumbai consistently prior to dedupe and filtering.",
      },
      {
        title: "Range-safe eligibility parsing",
        detail: "Switched min_years() from max to min numeric extraction while treating \"Fresher\" and \"Internship\" postings as 0 years.",
      },
      {
        title: "Zero runtime dependencies",
        detail: "Chose Python stdlib over Flask/FastAPI to keep cold starts instantaneous and deployment footprint minimal.",
      },
    ],
    outcomes: [
      "Deployed live at beep-hiring.vercel.app returning clean JSON for city and role filters (e.g. GET /jobs?city=Bengaluru returns 23 fresher records).",
      "Maintained concise NOTES.md documenting exact root causes, fixes, and intentional trade-offs.",
      "Added automated tests in tests/test_search.py covering filtering and newest-first ordering.",
    ],
  },
  {
    slug: "enterprise-data-quality-rca",
    title: "Enterprise Data Quality & Incident RCA Monitor",
    shortTitle: "Enterprise DQ & RCA",
    tagline: "Python + SQL validation pipeline for anomalies & incident triage.",
    summary:
      "Automated validation pipeline inspecting simulated manufacturing and order datasets for schema mismatches, duplicate serial numbers, and recurring failures.",
    category: "Data Quality & RCA",
    status: "Case Study",
    statusColor: "emerald",
    timeline: "Dec 2026",
    role: "Data & Automation Engineer",
    lenses: ["all", "data", "enterprise"],
    primaryLens: "data",
    featured: true,
    coverImage: "/images/enterprise-dq-cover.jpg",
    matGradient: "from-emerald-200/80 via-teal-200/75 to-sky-200/80",
    pastelBg: "bg-emerald-50/75",
    stack: ["Python", "SQL", "Excel", "REST APIs", "LLM Logs"],
    mermaid: `flowchart LR
  A["Order & Mfg Datasets"] --> B["Python + SQL Validator"]
  B --> C{"Anomaly Check"}
  C -->|Schema / Dupes| D["RCA Pattern Engine"]
  C -->|Clean| E["Verified Output"]
  D --> F["Excel Report + LLM Summary"]`,
    problem:
      "Manual inspection of operational manufacturing and order exports makes it easy to miss duplicate serial numbers, schema drift, and recurring failure patterns before they escalate into L2/L3 support incidents.",
    approach: [
      "Engineered a Python and SQL validation pipeline targeting simulated manufacturing and order datasets with deterministic rule checks.",
      "Flagged schema mismatches, missing fields, and duplicate serial numbers into structured exception tables.",
      "Automated recurring failure clustering and root-cause summarization using an LLM-assisted log summarization workflow.",
      "Exported stakeholder-ready Excel reports summarizing issue frequency and handoff context for operations teams.",
    ],
    highlights: [
      {
        title: "Deterministic schema auditing",
        detail: "Combined SQL integrity checks with Python validation scripts to isolate malformed records before reporting.",
      },
      {
        title: "Recurring failure pattern analysis",
        detail: "Grouped repeated defect signatures to distinguish isolated glitches from systemic upstream pipeline issues.",
      },
      {
        title: "L2/L3-ready handoff reports",
        detail: "Generated structured Excel summaries paired with concise LLM-assisted incident narratives to reduce triage ambiguity.",
      },
    ],
    outcomes: [
      "Consolidated multi-step anomaly detection, RCA grouping, and stakeholder reporting into a single repeatable workflow.",
      "Documented clear incident categories and troubleshooting context aligned with enterprise support standards.",
    ],
  },
  {
    slug: "brewn-bean-ecommerce",
    title: "Brew'n Bean — E-Commerce Web Application",
    shortTitle: "Brew'n Bean Storefront",
    tagline: "Responsive MongoDB & REST API storefront with functional QA checks.",
    summary:
      "Full-stack product catalog and user authentication storefront backed by MongoDB CRUD schemas, external API sync, and documented release verification.",
    category: "Full-Stack Web",
    status: "Case Study",
    statusColor: "violet",
    timeline: "Aug 2025 – Nov 2025",
    role: "Full-Stack Developer",
    lenses: ["all", "fullstack"],
    primaryLens: "fullstack",
    featured: true,
    coverImage: "/images/brewn-bean-cover.jpg",
    matGradient: "from-amber-200/75 via-rose-200/75 to-violet-200/80",
    pastelBg: "bg-rose-50/70",
    stack: ["MongoDB", "JavaScript", "REST APIs", "Vercel", "QA Testing"],
    mermaid: `flowchart LR
  A["Responsive Web UI"] --> B["REST API Layer"]
  C["External Product API"] --> B
  B --> D["MongoDB Catalog & Auth"]
  B --> E["Release QA & Defect Log"]`,
    problem:
      "Dynamic product catalogs require clean schema consistency across CRUD operations, authentication state, and external inventory feeds — without breaking responsive layouts across mobile and desktop screens.",
    approach: [
      "Modeled product catalog records and user authentication documents in MongoDB with clean, consistent schemas.",
      "Integrated external product APIs to automate dynamic catalog updates and keep inventory displays synchronized.",
      "Built responsive web views across desktop and mobile breakpoints using clean JavaScript (ES6+) workflows.",
      "Executed end-to-end functional testing, logged defect resolutions, and documented pre-release verification checklists prior to Vercel deployment.",
    ],
    highlights: [
      {
        title: "Structured MongoDB CRUD schemas",
        detail: "Kept product records, prices, and user auth payloads consistent to eliminate display mismatches.",
      },
      {
        title: "Automated catalog sync",
        detail: "Wired external REST APIs to refresh inventory views automatically rather than relying on static seed lists.",
      },
      {
        title: "Pre-release verification discipline",
        detail: "Logged functional test outcomes and defect closures before pushing releases.",
      },
    ],
    outcomes: [
      "Delivered a cohesive end-to-end e-commerce workflow spanning catalog storage, API synchronization, and responsive UI.",
      "Practiced full SDLC release readiness with documented test checks prior to deployment.",
    ],
  },
  {
    slug: "campus-placement-tracker",
    title: "Campus Placement & Application Tracker",
    shortTitle: "Placement Tracker",
    tagline: "Relational application lifecycle system with audit-ready validation.",
    summary:
      "Centralized SQL-backed tracker managing company records, interview schedules, multi-stage recruitment transitions, and conversion summary dashboards.",
    category: "Full-Stack & SQL Systems",
    status: "Case Study",
    statusColor: "indigo",
    timeline: "Jan 2026 – May 2026",
    role: "Software & Database Developer",
    lenses: ["all", "fullstack", "java", "data"],
    primaryLens: "fullstack",
    featured: false,
    coverImage: "/images/placement-tracker-cover.jpg",
    matGradient: "from-indigo-200/80 via-amber-100/80 to-rose-200/75",
    pastelBg: "bg-amber-50/65",
    stack: ["SQL", "Python", "REST APIs", "Validation", "UAT"],
    mermaid: `flowchart LR
  A["Company & Schedule Input"] --> B["Strict Input Validation"]
  B --> C["Relational SQL Store"]
  C --> D["Stage Transition Engine"]
  D --> E["Search & Status Dashboard"]`,
    problem:
      "Students and placement teams tracking dozens of applications across spreadsheets often hit duplicate entries, missed interview deadlines, and inconsistent stage counts.",
    approach: [
      "Designed a centralized relational schema capturing company metadata, interview schedules, and multi-stage status transitions.",
      "Built search, filter, and status-summary dashboards exposing upcoming milestones and pipeline bottlenecks.",
      "Enforced strict input validation and uniqueness checks to prevent duplicate entries and preserve audit-ready reporting.",
      "Executed end-to-end UAT scenarios and maintained concise technical documentation for reliable record updates.",
    ],
    highlights: [
      {
        title: "Duplicate-proof relational schemas",
        detail: "Constrained record identifiers and transitions so reporting dashboards always reflected accurate active stages.",
      },
      {
        title: "Operational pipeline visibility",
        detail: "Surfaced stage-wise conversion summaries, upcoming interview dates, and stalled applications in one view.",
      },
      {
        title: "UAT-verified persistence",
        detail: "Tested CRUD workflows end-to-end to ensure error-free updates across multi-step transitions.",
      },
    ],
    outcomes: [
      "Replaced fragmented manual tracking with an audit-ready, searchable relational application system.",
      "Documented test scenarios and data integrity rules supporting ongoing maintenance.",
    ],
  },
  {
    slug: "sap-abap-data-integrity",
    title: "SAP ABAP Data Integrity & DDIC Workflows",
    shortTitle: "SAP ABAP Integrity",
    tagline: "Enterprise dataset validation with DDIC, Open SQL, and RCA logs.",
    summary:
      "Structured enterprise data modeling and validation workflows built during my SAP ABAP Developer Trainee tenure at SEED Infotech (BIPARD Skill Park).",
    category: "Enterprise / SAP",
    status: "Case Study",
    statusColor: "violet",
    timeline: "Feb 2026 – Mar 2026",
    role: "SAP ABAP Developer Trainee",
    lenses: ["all", "enterprise", "data"],
    primaryLens: "enterprise",
    featured: false,
    coverImage: "/images/sap-abap-cover.jpg",
    matGradient: "from-purple-200/80 via-fuchsia-200/65 to-rose-200/80",
    pastelBg: "bg-purple-50/75",
    stack: ["SAP ABAP", "Open SQL", "DDIC", "UAT", "RCA"],
    mermaid: `flowchart LR
  A["SAP DDIC Tables"] --> B["Open SQL Queries"]
  B --> C["Internal Tables"]
  C --> D["Integrity & UAT Checks"]
  D --> E["Tech Specs & Error Logs"]`,
    problem:
      "Enterprise business workflows depend on strict referential accuracy across SAP tables. Small schema misunderstandings or unhandled exceptions can cascade into recurring processing defects.",
    approach: [
      "Modeled and analyzed structured enterprise datasets using SAP Data Dictionary (DDIC) objects and internal tables.",
      "Authored Open SQL queries to retrieve, cross-validate, and reconcile records across workflow states.",
      "Performed systematic debugging, root-cause error analysis, and UAT checks against compliance policies.",
      "Maintained technical specifications, test cases, and structured error logs for repeatable issue resolution.",
    ],
    highlights: [
      {
        title: "DDIC-first data modeling",
        detail: "Leveraged structured dictionary definitions to keep validations consistent across internal tables and queries.",
      },
      {
        title: "Compliance-aligned documentation",
        detail: "Recorded test cases, troubleshooting procedures, and defect logs following organizational coding standards.",
      },
    ],
    outcomes: [
      "Strengthened execution reliability and reduced recurring processing defects during trainee module audits.",
      "Built practical fluency in enterprise ERP data structures, Open SQL, and structured UAT handoffs.",
    ],
  },
  {
    slug: "dataset-auditing-visual-qa",
    title: "Dataset Auditing & Visual Pattern QA Playbook",
    shortTitle: "Dataset QA Playbook",
    tagline: "Structured annotation rubrics & schema QA across Labelbox & CVAT.",
    summary:
      "Workflow study detailing visual pattern classification quality gates, multi-table dataset auditing, and annotation review checklists using Labelbox, CVAT, and SageMaker.",
    category: "ML Data Ops & QA",
    status: "Workflow Study",
    statusColor: "sky",
    timeline: "2025 – 2026",
    role: "ML Data Ops & QA",
    lenses: ["all", "data"],
    primaryLens: "data",
    featured: false,
    coverImage: "/images/data-qa-cover.jpg",
    matGradient: "from-emerald-200/70 via-sky-200/75 to-violet-200/75",
    pastelBg: "bg-sky-50/75",
    stack: ["Labelbox", "CVAT", "SageMaker", "Python", "Excel"],
    mermaid: `flowchart LR
  A["Raw Visual & Tabular Data"] --> B["Rubric & Class Taxonomy"]
  B --> C["Labelbox / CVAT Review"]
  C --> D["SQL & Python Consistency Audit"]
  D --> E["Verified ML Dataset"]`,
    problem:
      "Machine learning models inherit label noise silently. Without repeatable auditing rubrics for visual pattern classification and tabular exports, ambiguous edge cases degrade downstream reliability.",
    approach: [
      "Defined clear class taxonomies and visual boundary guidelines for pattern classification tasks before review cycles.",
      "Combined annotation tooling (Labelbox, CVAT, Amazon SageMaker workflows) with Python and SQL checks on exported metadata.",
      "Built structured Excel QA summaries tracking null labels, conflicting tags, and edge-case escalations.",
    ],
    highlights: [
      {
        title: "Human + scripted QA pairing",
        detail: "Paired visual inspection checklists with automated duplicate and missing-label scans.",
      },
      {
        title: "Clear escalation guidelines",
        detail: "Standardized ambiguous example logs so reviewers converged quickly on consistent classification rules.",
      },
    ],
    outcomes: [
      "Created a reusable playbook translating software testing discipline directly into ML dataset quality assurance.",
      "Bridges InternBee Python/SQL cleaning experience with modern visual annotation workflows.",
    ],
  },
];

export const ENGINEERING_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
