import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatCard } from "@/components/primitives/StatCard";
import { Caption } from "@/components/primitives/Caption";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";

const levelTone = {
  High: "danger",
  Medium: "warning",
  Low: "success",
} as const;

export default function ImmunePage() {
  const im = patient.immuneContexture;
  return (
    <>
      <SectionHeader title="Immune Contexture" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard label="PD-L1 (CPS)" value={im.pdL1Cps} />
        <StatCard label="TME Subtype" value={im.tmeSubtype} />
        <StatCard
          label="Predicted IO Response"
          value={<Chip tone={levelTone[im.predictedIoResponse]}>{im.predictedIoResponse}</Chip>}
        />
      </div>

      <Caption>Immune Cell Infiltration</Caption>
      <div className="surface divide-y divide-line">
        {[
          { label: "CD8+ T Cells", level: im.cd8 },
          { label: "Tregs", level: im.tregs },
          { label: "Macrophages", level: im.macrophages },
        ].map((row) => (
          <div
            key={row.label}
            className="px-5 py-3 flex items-center justify-between"
          >
            <span className="text-sm text-ink">{row.label}</span>
            <Chip tone={levelTone[row.level]}>{row.level}</Chip>
          </div>
        ))}
      </div>
    </>
  );
}
