"use client";

import { useEffect, useId, useState } from "react";

interface MermaidDiagramProps {
  chart: string;
  caption?: string;
}

export function MermaidDiagram({ chart, caption }: MermaidDiagramProps) {
  const reactId = useId();
  const safeId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          securityLevel: "loose",
          fontFamily: "Plus Jakarta Sans, system-ui, sans-serif",
          themeVariables: {
            background: "#FFFFFF",
            primaryColor: "#EEF2FF",
            primaryTextColor: "#111115",
            primaryBorderColor: "#6366F1",
            secondaryColor: "#ECFDF5",
            secondaryBorderColor: "#10B981",
            tertiaryColor: "#FFF1F2",
            tertiaryBorderColor: "#F43F5E",
            lineColor: "#7C3AED",
            textColor: "#111115",
            fontSize: "13px",
          },
          flowchart: {
            curve: "basis",
            padding: 16,
            useMaxWidth: true,
          },
        });

        const { svg: rendered } = await mermaid.render(safeId, chart);
        if (!cancelled) {
          setSvg(rendered);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not render diagram");
        }
      }
    }

    renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart, safeId]);

  return (
    <div className="rounded-[22px] border border-[#E9E9EE] bg-white/90 p-5 sm:p-6 shadow-[0_8px_28px_-18px_rgba(17,17,21,0.1)]">
      {caption && (
        <div className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A7A86]">
          {caption}
        </div>
      )}
      {error ? (
        <pre className="overflow-x-auto rounded-xl bg-[#F8F8FA] p-4 font-mono text-[12px] text-[#5C5C68]">
          {chart}
        </pre>
      ) : svg ? (
        <div
          className="mermaid-container overflow-x-auto py-2"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="flex h-36 items-center justify-center rounded-xl bg-[#F8F8FA] font-mono text-[12px] text-[#8E8E9A]">
          Rendering architecture diagram...
        </div>
      )}
    </div>
  );
}
