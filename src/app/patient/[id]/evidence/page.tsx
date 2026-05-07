import { ReportLockGuard } from "@/components/guards/ReportLockGuard";
import { PageHeader } from "@/components/primitives/PageHeader";
import { RankCard } from "@/components/primitives/RankCard";
import { Caption } from "@/components/primitives/Caption";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";
import type { DeepEvidence as DeepEvidenceType } from "@/data/types";

function GenomicEvidence({ rows }: { rows: DeepEvidenceType["genomicEvidence"] }) {
  return (
    <div className="surface overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-zinc-50">
          <tr className="text-left">
            {[
              "Gene / Variant",
              "Type",
              "AF",
              "Role",
              "CIViC",
              "Therapy Tag",
              "PMID",
            ].map((h) => (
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
          {rows.map((r) => (
            <tr key={r.geneVariant}>
              <td className="px-4 py-3 font-mono font-semibold text-ink">
                {r.geneVariant}
              </td>
              <td className="px-4 py-3 text-ink-muted">{r.type}</td>
              <td className="px-4 py-3 font-mono">{r.af}%</td>
              <td className="px-4 py-3 text-ink">{r.role}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-2">
                  <Chip tone="info">{`Level ${r.civic.level}`}</Chip>
                  <span className="font-mono text-xs text-ink-muted">
                    {r.civic.id}
                  </span>
                </span>
              </td>
              <td className="px-4 py-3">
                <Chip tone="teal">{r.therapyTag}</Chip>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-ink-muted">
                {r.pmid}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DeepBody({ d }: { d: DeepEvidenceType }) {
  return (
    <div className="space-y-6">
      <Caption>Drug Mechanism & Pharmacology</Caption>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="surface p-4">
          <div className="section-caption mb-2">Drug Class</div>
          <div className="text-sm text-ink">{d.drugClass}</div>
        </div>
        <div className="surface p-4">
          <div className="section-caption mb-2">Mechanism of Action</div>
          <div className="text-sm text-ink">{d.mechanismOfAction}</div>
        </div>
      </div>

      <Caption>Patient-Specific Rationale</Caption>
      <div className="rounded-xl border border-line bg-bg-alt p-4 text-sm text-ink">
        {d.patientSpecificRationale}
      </div>

      <Caption>Genomic Evidence</Caption>
      <GenomicEvidence rows={d.genomicEvidence} />

      {d.pathwayEvidence ? (
        <>
          <Caption>Pathway & Transcriptomic Evidence</Caption>
          <div className="surface p-4 flex items-start gap-4">
            <div className="rounded-lg bg-rose-100 text-rose-700 px-3 py-2 text-center min-w-[64px]">
              <div className="text-[10px] uppercase tracking-caption">
                Activity
              </div>
              <div className="text-base font-semibold">
                {d.pathwayEvidence.activity.toFixed(2)}
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-semibold text-ink">
                  {d.pathwayEvidence.pathway}
                </span>
                {d.pathwayEvidence.tags.map((t) => (
                  <Chip key={t} tone="purple">
                    {t}
                  </Chip>
                ))}
              </div>
              <p className="text-sm text-ink-muted mt-2">
                {d.pathwayEvidence.description}
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <Chip tone="teal">{d.pathwayEvidence.therapy}</Chip>
                <span className="text-ink-muted">{d.pathwayEvidence.note}</span>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {d.clinicalEvidence?.length ? (
        <>
          <Caption>Clinical Evidence — Guidelines & Databases</Caption>
          <div className="space-y-2">
            {d.clinicalEvidence.map((c, i) => (
              <div
                key={i}
                className="surface px-4 py-3 flex items-start gap-3"
              >
                <span className="text-sm font-semibold text-ink min-w-[140px]">
                  {c.source}
                </span>
                <Chip tone="info">{`Level ${c.level}`}</Chip>
                <span className="text-sm text-ink flex-1">{c.statement}</span>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {d.publicCohort ? (
        <>
          <Caption>Public Cohort Evidence</Caption>
          <div className="surface p-4">
            <div className="text-sm font-semibold text-ink">
              {d.publicCohort.trialName}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm">
              <span>
                <span className="text-ink-faint mr-1">N:</span>
                <span className="font-semibold text-ink">
                  {d.publicCohort.n}
                </span>
              </span>
              <span>
                <span className="text-ink-faint mr-1">PFS:</span>
                <span className="font-semibold text-ink">
                  {d.publicCohort.pfs}
                </span>
              </span>
              <span>
                <span className="text-ink-faint mr-1">ORR:</span>
                <span className="font-semibold text-ink">
                  {d.publicCohort.orr}
                </span>
              </span>
            </div>
            <div className="mt-1 text-xs text-ink-muted">
              {d.publicCohort.note}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

export default function EvidencePage() {
  return (
    <ReportLockGuard patientId={patient.id}>
      <main className="flex-1 px-8 py-8 max-w-[1200px] w-full mx-auto">
        <PageHeader
          title="Evidence & Data Sources"
          description="Drill into the genomic, pathway, guideline, and clinical-cohort evidence behind each recommendation."
        />

        <div className="space-y-3">
          {patient.deepEvidence.map((d) => (
            <RankCard
              key={d.drug}
              rank={d.rank}
              drug={d.drug}
              chips={[{ label: `Score ${d.score.toFixed(1)} / 10`, tone: "neutral" }]}
              favorability={`#${d.rank} — ${d.favorability}`}
              score={d.score}
              confidence={Math.round(d.score * 10)}
              defaultOpen={d.rank === 1}
            >
              <DeepBody d={d} />
            </RankCard>
          ))}
        </div>
      </main>
    </ReportLockGuard>
  );
}
