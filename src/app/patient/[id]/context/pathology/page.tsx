import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatCard } from "@/components/primitives/StatCard";
import { Caption } from "@/components/primitives/Caption";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";

export default function PathologyPage() {
  const p = patient.pathologyRadiology;
  return (
    <>
      <SectionHeader title="Pathology & Radiology" />

      <Caption>Pathology Features</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard label="Grade" value={p.grade} />
        <StatCard label="Ki-67" value={`${p.ki67Percent}%`} />
        <StatCard
          label="Lymphovascular Invasion"
          value={<Chip tone={p.lvi === "Present" ? "danger" : "success"}>{p.lvi}</Chip>}
        />
      </div>

      <Caption>Radiology Summary</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Latest Scan Date" value={p.latestScanDate} />
        <StatCard
          label="Response Assessment"
          value={
            <Chip
              tone={
                p.responseAssessment === "PD"
                  ? "danger"
                  : p.responseAssessment === "PR" || p.responseAssessment === "CR"
                    ? "success"
                    : "warning"
              }
            >
              {p.responseAssessment}
            </Chip>
          }
        />
        <StatCard label="Largest Lesion" value={`${p.largestLesionMm} mm`} />
        <div className="surface p-4 md:col-span-3">
          <div className="section-caption mb-2">Notes</div>
          <div className="text-sm text-ink">{p.notes}</div>
        </div>
      </div>
    </>
  );
}
