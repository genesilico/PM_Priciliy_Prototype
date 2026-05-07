import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatCard } from "@/components/primitives/StatCard";
import { Caption } from "@/components/primitives/Caption";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";

const severityTone = {
  Controlled: "success",
  Mild: "info",
  Low: "info",
  Moderate: "warning",
  Severe: "danger",
  High: "danger",
} as const;

export default function PerformancePage() {
  return (
    <>
      <SectionHeader title="Performance & Comorbidities" />

      <Caption>Performance Status</Caption>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <StatCard label="ECOG" value={patient.performance.ecog} />
        <StatCard
          label="Karnofsky Score"
          value={`${patient.performance.karnofsky}%`}
        />
      </div>

      <Caption>Comorbidities</Caption>
      <div className="surface divide-y divide-line">
        {patient.comorbidities.map((c) => (
          <div
            key={c.name}
            className="px-5 py-3 flex items-center justify-between"
          >
            <span className="text-sm text-ink">{c.name}</span>
            <Chip tone={severityTone[c.severity]}>{c.severity}</Chip>
          </div>
        ))}
      </div>
    </>
  );
}
