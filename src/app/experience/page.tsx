import type { Metadata } from "next";
import { ExperienceClient } from "@/components/ExperienceClient";

export const metadata: Metadata = {
  title: "Experience & Skills",
  description:
    "Internships at SEED Infotech (SAP ABAP), InternBee (Data Science), and Internshipwala Careers (Web Development), plus education and skills matrix.",
};

export default function ExperiencePage() {
  return <ExperienceClient />;
}
