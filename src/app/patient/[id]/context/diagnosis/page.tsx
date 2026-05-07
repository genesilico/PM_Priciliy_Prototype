import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatCard } from "@/components/primitives/StatCard";
import { Caption } from "@/components/primitives/Caption";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";

export default function DiagnosisPage() {
  const dx = patient.diagnosis;
  const tb = patient.tumorBiology;
  return (
    <>
      <SectionHeader title="Diagnosis & Tumor Biology" />

      <Caption>Diagnosis</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard label="Primary Cancer" value={dx.primaryCancer} />
        <StatCard label="Histology" value={dx.histology} />
        <StatCard label="Laterality" value={dx.laterality} />
        <StatCard label="Stage" value={dx.stage} />
        <StatCard label="TNM" value={dx.tnm} />
        <StatCard label="Diagnosis Date" value={dx.diagnosisDate} />
        <div className="surface p-4 md:col-span-3">
          <div className="section-caption mb-2">Metastatic Sites</div>
          <div className="flex flex-wrap gap-2">
            {dx.metastaticSites.map((s) => (
              <Chip key={s} tone="neutral" variant="outlined">
                {s}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <Caption>Tumor Biology</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Subtype" value={tb.subtype} />
        <StatCard
          label="ER Status"
          value={
            <span className="flex items-center gap-2">
              <Chip tone={tb.erStatus.value === "Positive" ? "success" : "danger"}>
                {tb.erStatus.value}
              </Chip>
              {tb.erStatus.percent != null ? (
                <span className="text-sm font-semibold text-ink">
                  {tb.erStatus.percent}%
                </span>
              ) : null}
            </span>
          }
        />
        <StatCard
          label="PR Status"
          value={
            <Chip tone={tb.prStatus.value === "Positive" ? "success" : "danger"}>
              {tb.prStatus.value}
            </Chip>
          }
        />
        <StatCard
          label="HER2 Status"
          value={
            <span className="flex items-center gap-2">
              <span>{tb.her2Status.value}</span>
              {tb.her2Status.ihc ? (
                <Chip tone="neutral">{tb.her2Status.ihc}</Chip>
              ) : null}
            </span>
          }
        />
        <StatCard label="FISH" value={tb.fish} />
      </div>
    </>
  );
}
