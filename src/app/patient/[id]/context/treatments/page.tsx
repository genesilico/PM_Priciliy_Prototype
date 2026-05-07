import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Caption } from "@/components/primitives/Caption";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";

const responseTone = {
  CR: "success",
  PR: "success",
  SD: "warning",
  PD: "danger",
} as const;

export default function TreatmentsPage() {
  const th = patient.treatmentHistory;
  return (
    <>
      <SectionHeader title="Treatment History" />

      <Caption>Prior Lines of Therapy</Caption>
      <div className="space-y-3 mb-8">
        {th.priorLines.map((line) => (
          <div
            key={line.index}
            className="surface p-4 flex items-center gap-4"
          >
            <div className="h-9 w-9 shrink-0 rounded-full bg-zinc-100 text-ink font-semibold flex items-center justify-center">
              {line.index}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-ink">{line.regimen}</div>
              <div className="text-xs text-ink-muted mt-1">
                <span className="mr-3">
                  <span className="text-ink-faint">Duration:</span>{" "}
                  {line.durationMonths} mo
                </span>
                <span>
                  <span className="text-ink-faint">D/C Reason:</span>{" "}
                  {line.discontinuationReason}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-caption text-ink-muted mb-1">
                Best Response
              </div>
              <Chip tone={responseTone[line.bestResponse]}>{line.bestResponse}</Chip>
            </div>
          </div>
        ))}
      </div>

      <Caption>Current Treatment</Caption>
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
        <div className="text-sm font-semibold text-ink">{th.current.regimen}</div>
        <div className="text-xs text-ink-muted mt-1">
          <span className="text-ink-faint">Intent:</span> {th.current.intent}
        </div>
      </div>
    </>
  );
}
