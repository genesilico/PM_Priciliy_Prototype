"use client";

import { Pencil } from "lucide-react";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  showAnnotate?: boolean;
}

export function SectionHeader({
  title,
  description,
  actions,
  showAnnotate = true,
}: SectionHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 mb-5">
      <div>
        <h2 className="text-xl font-semibold text-ink">{title}</h2>
        {description ? (
          <p className="mt-1 text-sm text-ink-muted">{description}</p>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        {actions}
        {showAnnotate ? (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink hover:bg-zinc-50"
            onClick={() => alert("Annotate is stubbed for v1.")}
          >
            <Pencil className="h-3.5 w-3.5" />
            Annotate
          </button>
        ) : null}
      </div>
    </div>
  );
}
