import { Bot } from "lucide-react";
import { ReportLockGuard } from "@/components/guards/ReportLockGuard";
import { PageHeader } from "@/components/primitives/PageHeader";
import { TimelineStep } from "@/components/primitives/TimelineStep";
import { patient } from "@/data/patient";

export default function ReasoningPage() {
  const steps = patient.reasoningTrace;
  return (
    <ReportLockGuard patientId={patient.id}>
      <main className="flex-1 px-8 py-8 max-w-[1200px] w-full mx-auto">
        <PageHeader
          title={
            <span className="inline-flex items-center gap-2">
              <Bot className="h-5 w-5 text-ink-muted" />
              Agentic Reasoning Trace
            </span>
          }
          description="Each agent module that contributed to the recommendation, with the data it consulted and the finding it produced."
        />

        <ol className="pt-2">
          {steps.map((s, i) => (
            <TimelineStep
              key={s.index}
              index={s.index}
              module={s.module}
              data={s.data}
              finding={s.finding}
              confidence={s.confidence}
              accent={s.accent}
              isLast={i === steps.length - 1}
            />
          ))}
        </ol>

        <div className="surface p-4 mt-4 bg-bg-alt">
          <div className="text-sm text-ink">
            <span className="font-semibold">{steps.length} modules invoked</span>
            {" — "}
            all steps completed with high confidence. Final recommendation
            produced by{" "}
            <span className="font-mono font-semibold">DecisionAggregator</span>{" "}
            at confidence{" "}
            <span className="font-semibold">
              {steps[steps.length - 1]?.confidence ?? 0}%
            </span>
            .
          </div>
        </div>
      </main>
    </ReportLockGuard>
  );
}
