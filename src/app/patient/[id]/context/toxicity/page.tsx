import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatCard } from "@/components/primitives/StatCard";
import { Caption } from "@/components/primitives/Caption";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";

const levelTone = {
  Low: "success",
  Moderate: "warning",
  High: "danger",
} as const;

const responseTone = {
  CR: "success",
  PR: "success",
  SD: "warning",
  PD: "danger",
} as const;

export default function ToxicityPage() {
  const tr = patient.toxicityResponse;
  return (
    <>
      <SectionHeader title="Toxicity Risk & Response Assessment" />

      <Caption>Toxicity Risk Profile</Caption>
      <div className="surface divide-y divide-line mb-8">
        {tr.risks.map((r) => (
          <div
            key={r.type}
            className="px-5 py-3 flex items-center justify-between"
          >
            <span className="text-sm text-ink">{r.type}</span>
            <Chip tone={levelTone[r.level]}>{r.level}</Chip>
          </div>
        ))}
      </div>

      <Caption>Response Assessment</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          label="Latest Response"
          value={<Chip tone={responseTone[tr.latestResponse]}>{tr.latestResponse}</Chip>}
        />
        <StatCard label="Assessment Date" value={tr.assessmentDate} />
        <StatCard label="Method" value={tr.method} />
      </div>
    </>
  );
}
