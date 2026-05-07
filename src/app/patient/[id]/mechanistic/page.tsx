import { Brain, ChevronRight } from "lucide-react";
import { ReportLockGuard } from "@/components/guards/ReportLockGuard";
import { PageHeader } from "@/components/primitives/PageHeader";
import { Chip } from "@/components/primitives/Chip";
import { cn } from "@/lib/cn";
import { patient } from "@/data/patient";
import type { MechanisticFlowCell, MechanisticLayer } from "@/data/types";

const roleStyles: Record<MechanisticFlowCell["role"], string> = {
  MUTATION: "bg-violet-50 border-violet-200 text-violet-900",
  PATHWAY: "bg-rose-50 border-rose-200 text-rose-900",
  MECHANISM: "bg-amber-50 border-amber-200 text-amber-900",
  THERAPY: "bg-emerald-50 border-emerald-200 text-emerald-900",
};

const roleLabel: Record<MechanisticFlowCell["role"], string> = {
  MUTATION: "Mutation",
  PATHWAY: "Pathway",
  MECHANISM: "Mechanism",
  THERAPY: "Therapy",
};

const layerStyles: Record<MechanisticLayer["layer"], string> = {
  Genomic: "bg-violet-50 border-violet-200",
  Pathway: "bg-rose-50 border-rose-200",
  "Clinical History": "bg-amber-50 border-amber-200",
  "AI Prediction": "bg-teal-50 border-teal-200",
  Guideline: "bg-blue-50 border-blue-200",
};

function FlowCell({ cell }: { cell: MechanisticFlowCell }) {
  return (
    <div
      className={cn(
        "rounded-lg border p-3 min-w-[180px] flex-1",
        roleStyles[cell.role],
      )}
    >
      <div className="text-[10px] uppercase tracking-caption opacity-80">
        {cell.role}
      </div>
      <div className="text-sm font-semibold mt-1 font-mono">{cell.label}</div>
    </div>
  );
}

export default function MechanisticPage() {
  const m = patient.mechanistic;
  return (
    <ReportLockGuard patientId={patient.id}>
      <main className="flex-1 px-8 py-8 max-w-[1200px] w-full mx-auto">
        <PageHeader
          title="Mechanistic Explanation"
          description="How the AI connects mutations, pathways, and mechanisms to selected therapies."
        />

        <div className="surface p-5 mb-8 flex gap-4">
          <div className="h-10 w-10 shrink-0 rounded-lg bg-zinc-100 flex items-center justify-center">
            <Brain className="h-5 w-5 text-ink-muted" />
          </div>
          <div>
            <div className="section-caption mb-1">Precily AI Synthesis</div>
            <p className="text-sm text-ink leading-relaxed">{m.synthesis}</p>
          </div>
        </div>

        <div className="mb-3">
          <h2 className="text-base font-semibold text-ink">
            Mechanistic Flow Diagram
          </h2>
          <p className="text-xs text-ink-muted mt-1">
            Mutation → Pathway → Mechanism → Therapy decision
          </p>
        </div>

        <div className="surface p-5 mb-4 space-y-4">
          {m.flow.map((row, ri) => (
            <div key={ri} className="flex items-center gap-2 flex-wrap">
              {row.map((cell, ci) => (
                <div key={ci} className="flex items-center gap-2 flex-1">
                  <FlowCell cell={cell} />
                  {ci < row.length - 1 ? (
                    <ChevronRight className="h-4 w-4 text-ink-faint shrink-0" />
                  ) : null}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-10">
          <Chip tone="purple">Mutation</Chip>
          <Chip tone="danger">Pathway</Chip>
          <Chip tone="warning">Mechanism</Chip>
          <Chip tone="success">Therapy</Chip>
          <Chip tone="neutral">Decision</Chip>
        </div>

        <div className="space-y-3">
          {m.layers.map((layer) => (
            <div
              key={layer.layer}
              className={cn("rounded-xl border p-5", layerStyles[layer.layer])}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-ink">
                    {layer.layer} Layer
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    Impact: {layer.impact}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-caption text-ink-muted">
                    Confidence
                  </div>
                  <div className="text-sm font-semibold text-ink">
                    {layer.confidence}%
                  </div>
                </div>
              </div>
              <ul className="mt-3 list-disc pl-5 text-sm text-ink space-y-1">
                {layer.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>
    </ReportLockGuard>
  );
}
