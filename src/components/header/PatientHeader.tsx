"use client";

import {
  Activity,
  AlertTriangle,
  FileText,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import type { Patient, PatientFlag } from "@/data/types";
import { Chip } from "@/components/primitives/Chip";

const iconMap = {
  activity: Activity,
  shield: ShieldAlert,
  "alert-triangle": AlertTriangle,
  sliders: SlidersHorizontal,
} as const;

function flagToChip(flag: PatientFlag) {
  const Icon = iconMap[flag.icon];
  const tone =
    flag.tone === "teal" ? "teal" : flag.tone === "red" ? "danger" : "neutral";
  return (
    <Chip
      key={flag.label}
      tone={tone}
      variant={flag.variant}
      icon={<Icon className="h-3.5 w-3.5" />}
    >
      {flag.label}
    </Chip>
  );
}

export function PatientHeader({ patient }: { patient: Patient }) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-line">
      <div className="px-6 py-3 flex items-center gap-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-base font-semibold text-ink">
              {patient.id}
            </span>
            <span className="inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-600">
              {patient.sex}, {patient.ageYears}
            </span>
          </div>
          <div className="mt-0.5 text-xs text-ink-muted">
            {patient.diagnosisSummary}
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-2 flex-1 justify-center flex-wrap">
          {patient.flags.map(flagToChip)}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink hover:bg-zinc-50"
            onClick={() => alert("Original Report preview is stubbed for v1.")}
          >
            <FileText className="h-3.5 w-3.5" />
            Original Report
          </button>
          <div className="flex items-center gap-2 pl-3 border-l border-line">
            <Sparkles className="h-4 w-4 text-brand-teal" />
            <div className="leading-tight">
              <div className="text-[10px] uppercase tracking-caption text-ink-muted">
                Precily
              </div>
              <div className="text-xs font-semibold text-ink">
                Clinical Copilot
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:hidden flex items-center gap-2 px-6 pb-3 flex-wrap">
        {patient.flags.map(flagToChip)}
      </div>
    </header>
  );
}
