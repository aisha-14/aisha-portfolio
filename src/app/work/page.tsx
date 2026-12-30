import type { Metadata } from "next";
import { WorkArchiveClient } from "@/components/WorkArchiveClient";

export const metadata: Metadata = {
  title: "Work Archive",
  description:
    "Verified software engineering, backend API, full-stack web, SAP ABAP, and data quality case studies by Aisha Hassan.",
};

export default function WorkPage() {
  return <WorkArchiveClient />;
}
