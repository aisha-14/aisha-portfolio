import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[600px] flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8E8E9A]">
        404 · Not Found
      </span>
      <h1 className="mt-2 text-[34px] font-bold tracking-[-0.03em] text-[#111115]">
        This page stepped out.
      </h1>
      <p className="mt-3 text-[15px] text-[#5C5C68]">
        The route you requested does not exist. Head back to the overview or browse the work archive.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#111115] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back home</span>
      </Link>
    </div>
  );
}
