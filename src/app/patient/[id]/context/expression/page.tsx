import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Caption } from "@/components/primitives/Caption";
import { cn } from "@/lib/cn";
import { patient } from "@/data/patient";

const levelClasses = {
  High: "text-rose-600",
  Medium: "text-amber-600",
  Low: "text-emerald-600",
} as const;

export default function ExpressionPage() {
  const ep = patient.expressionPathways;
  return (
    <>
      <SectionHeader title="Expression & Pathway Activity" />

      <Caption>RNA Expression Summary</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {ep.rnaExpression.map((g) => (
          <div key={g.gene} className="surface p-4">
            <div className="text-sm font-mono font-semibold text-ink">
              {g.gene}
            </div>
            <div
              className={cn(
                "mt-2 text-2xl font-semibold",
                levelClasses[g.level],
              )}
            >
              {g.level}
            </div>
          </div>
        ))}
      </div>

      <Caption>Activated Pathways</Caption>
      <div className="space-y-3 mb-8">
        {ep.pathways
          .filter((p) => p.kind === "activated")
          .map((p) => (
            <div
              key={p.name}
              className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-center justify-between gap-4"
            >
              <div>
                <div className="font-semibold text-rose-800">{p.name}</div>
                <div className="text-xs text-rose-700/80 mt-0.5 font-mono">
                  Drivers: {p.drivers.join(", ")}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-caption text-rose-600">
                  Score
                </div>
                <div className="text-lg font-semibold text-rose-800">
                  {p.score.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
      </div>

      <Caption>Resistance Pathways</Caption>
      <div className="space-y-3">
        {ep.pathways
          .filter((p) => p.kind === "resistance")
          .map((p) => (
            <div
              key={p.name}
              className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-center justify-between gap-4"
            >
              <div>
                <div className="font-semibold text-amber-800">{p.name}</div>
                <div className="text-xs text-amber-700/80 mt-0.5 font-mono">
                  Drivers: {p.drivers.join(", ")}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-caption text-amber-600">
                  Score
                </div>
                <div className="text-lg font-semibold text-amber-800">
                  {p.score.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}
