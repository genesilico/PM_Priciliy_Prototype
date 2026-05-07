import { Star } from "lucide-react";
import { ReportLockGuard } from "@/components/guards/ReportLockGuard";
import { PageHeader } from "@/components/primitives/PageHeader";
import { RankCard } from "@/components/primitives/RankCard";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";
import type { ChipTone } from "@/components/primitives/Chip";
import type { RecommendationEvidenceRow } from "@/data/types";

function polarityTone(p: RecommendationEvidenceRow["polarity"]): ChipTone {
  if (p.startsWith("Pro")) return "success";
  return "danger";
}

function EvidenceTable({
  rows,
}: {
  rows: RecommendationEvidenceRow[];
}) {
  return (
    <div className="surface overflow-x-auto">
      <div className="px-4 py-2 section-caption">Evidence Summary</div>
      <table className="w-full text-sm">
        <thead className="bg-zinc-50">
          <tr className="text-left">
            {["Tier", "Evidence Type", "Statement", "Polarity"].map((h) => (
              <th
                key={h}
                className="px-4 py-2 section-caption !text-[11px] font-semibold"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-zinc-50/40"}>
              <td className="px-4 py-3 font-mono">{row.tier}</td>
              <td className="px-4 py-3 text-ink-muted">{row.evidenceType}</td>
              <td className="px-4 py-3 text-ink">{row.statement}</td>
              <td className="px-4 py-3">
                <Chip tone={polarityTone(row.polarity)}>{row.polarity}</Chip>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function RecommendationsPage() {
  const recs = patient.recommendations;
  const live = recs.filter((r) => r.tier !== "Not Recommended");
  const deprioritized = recs.filter((r) => r.tier === "Not Recommended");

  return (
    <ReportLockGuard patientId={patient.id}>
      <main className="flex-1 px-8 py-8 max-w-[1200px] w-full mx-auto">
        <PageHeader
          title="AI Therapy Recommendations"
          description="Ranked by Precily weighted evidence score. Expand each card to view the supporting evidence breakdown."
          right={
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3" /> Precily Score / 10
              </span>
              <span className="text-emerald-700 font-semibold">Pro +++</span>
              <span className="text-rose-700 font-semibold">Con ---</span>
            </div>
          }
        />

        <div className="space-y-3">
          {live.map((r) => (
            <RankCard
              key={r.drug}
              rank={r.rank}
              drug={r.drug}
              chips={[
                ...(r.preference
                  ? ([{ label: r.preference, tone: "info" as const }])
                  : []),
                { label: r.tier, tone: r.tier === "Tier 1" ? "teal" : "neutral" },
              ]}
              favorability={r.favorability}
              score={r.precilyScore}
              confidence={r.confidence}
              defaultOpen={r.rank === 1}
            >
              <EvidenceTable rows={r.evidence} />
            </RankCard>
          ))}
        </div>

        {deprioritized.length > 0 ? (
          <>
            <div className="mt-10 mb-4">
              <h2 className="text-base font-semibold text-ink">
                Deprioritized / Not Recommended
              </h2>
              <p className="text-xs text-ink-muted mt-1">
                Therapies the AI considered but ranked low for this patient.
              </p>
            </div>
            <div className="space-y-3">
              {deprioritized.map((r) => (
                <RankCard
                  key={r.drug}
                  rank={r.rank}
                  drug={r.drug}
                  chips={[
                    { label: "Not Recommended", tone: "danger" as const },
                  ]}
                  favorability={r.favorability}
                  score={r.precilyScore}
                  confidence={r.confidence}
                  badgeTone="danger"
                >
                  <EvidenceTable rows={r.evidence} />
                </RankCard>
              ))}
            </div>
          </>
        ) : null}
      </main>
    </ReportLockGuard>
  );
}
