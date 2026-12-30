import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getLocalAssetFlags } from "@/lib/assets";
import { PROFILE } from "@/data/portfolio";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ResumeModal } from "@/components/ResumeModal";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://aisha-hassan-portfolio.vercel.app"
  ),
  title: {
    default: `${PROFILE.name} — Software Engineer & Data Systems`,
    template: `%s · ${PROFILE.name}`,
  },
  description:
    "2026 Computer Science graduate building reliable web applications, audited data pipelines, and SAP enterprise workflows across Java, Python, SQL, and full-stack tooling.",
  openGraph: {
    title: `${PROFILE.name} — Software Engineer & Data Systems`,
    description:
      "Light-mode prismatic engineering portfolio featuring verified projects, SAP ABAP & Data Science internships, and role-adaptive career lenses.",
    type: "website",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Software Engineer`,
    description:
      "B.Tech CSE 2026 · Java, Python, SQL, Full-Stack Web, Data QA & SAP ABAP.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const assets = getLocalAssetFlags();

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col antialiased selection:bg-violet-200/70 selection:text-[#111115]">
        <PortfolioProvider assets={assets}>
          <ScrollProgressBar />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
          <CommandPalette />
          <ResumeModal />
        </PortfolioProvider>
      </body>
    </html>
  );
}
