"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReportStore } from "@/state/reportStore";

interface TabDef {
  label: string;
  hrefSegment: string;
  locked: boolean;
}

export function TopTabs({ patientId }: { patientId: string }) {
  const pathname = usePathname();
  const reportGenerated = useReportStore((s) => s.reportGenerated);

  const tabs: TabDef[] = [
    { label: "Patient Context", hrefSegment: "context", locked: false },
    { label: "Recommendations", hrefSegment: "recommendations", locked: !reportGenerated },
    { label: "Molecular Landscape", hrefSegment: "molecular", locked: !reportGenerated },
    { label: "Mechanistic Explanation", hrefSegment: "mechanistic", locked: !reportGenerated },
    { label: "Deep Evidence", hrefSegment: "evidence", locked: !reportGenerated },
    { label: "Reasoning Trace", hrefSegment: "reasoning", locked: !reportGenerated },
  ];

  return (
    <div className="bg-white border-b border-line sticky top-[64px] z-20">
      <nav className="flex items-stretch gap-1 px-6 overflow-x-auto">
        {tabs.map((tab) => {
          const href = `/patient/${patientId}/${tab.hrefSegment}`;
          const active = pathname?.startsWith(href);
          if (tab.locked) {
            return (
              <span
                key={tab.label}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-[11px] font-semibold uppercase tracking-caption text-ink-faint cursor-not-allowed select-none"
              >
                <Lock className="h-3 w-3" />
                {tab.label}
              </span>
            );
          }
          return (
            <Link
              key={tab.label}
              href={href}
              className={cn(
                "relative inline-flex items-center px-3 py-3 text-[11px] font-semibold uppercase tracking-caption hover:text-ink",
                active ? "text-ink" : "text-ink-muted",
              )}
            >
              {tab.label}
              {active ? (
                <span className="absolute left-3 right-3 bottom-0 h-[2px] bg-ink" />
              ) : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
