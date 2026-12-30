import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Aisha Hassan via email, phone, LinkedIn, GitHub, or download her verified resume PDF editions.",
};

export default function ContactPage() {
  return <ContactClient />;
}
