import { Pill, Plus, TrendingDown } from "lucide-react";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Caption } from "@/components/primitives/Caption";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";

export default function DrugsPage() {
  const items = patient.drugPredictions.items;
  const sensitive = items.filter((i) => i.bucket === "sensitive");
  const resistant = items.filter((i) => i.bucket === "resistant");

  return (
    <>
      <SectionHeader title="Drug Response Predictions" />

      <Caption>Predicted Sensitive</Caption>
      <div className="space-y-3 mb-8">
        {sensitive.map((d) => (
          <div
            key={d.drug}
            className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-center gap-4"
          >
            <div className="h-9 w-9 shrink-0 rounded-full bg-white text-emerald-600 flex items-center justify-center">
              <Pill className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-emerald-900">
                {d.drug}
              </div>
              <div className="text-xs text-emerald-800/80 mt-0.5">
                {d.rationale}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-caption text-emerald-700">
                Confidence
              </div>
              <div className="text-lg font-semibold text-emerald-900">
                {d.confidence}%
              </div>
            </div>
          </div>
        ))}
      </div>

      <Caption>Predicted Resistant</Caption>
      <div className="space-y-3 mb-6">
        {resistant.map((d) => (
          <div
            key={d.drug}
            className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-center gap-4"
          >
            <div className="h-9 w-9 shrink-0 rounded-full bg-white text-rose-600 flex items-center justify-center">
              <TrendingDown className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-rose-900">{d.drug}</div>
              <div className="text-xs text-rose-800/80 mt-0.5">
                {d.rationale}
              </div>
            </div>
            <Chip tone="danger">Resistant</Chip>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="w-full rounded-xl border-2 border-dashed border-line py-4 text-sm font-medium text-ink-muted hover:bg-zinc-50 inline-flex items-center justify-center gap-2"
        onClick={() => alert("Recommend-a-drug form is stubbed for v1.")}
      >
        <Plus className="h-4 w-4" />
        Recommend a Drug to Consider
      </button>
    </>
  );
}
