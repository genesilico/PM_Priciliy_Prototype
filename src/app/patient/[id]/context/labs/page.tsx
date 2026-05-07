import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatCard } from "@/components/primitives/StatCard";
import { Caption } from "@/components/primitives/Caption";
import { patient } from "@/data/patient";

export default function LabsPage() {
  const l = patient.labs;
  return (
    <>
      <SectionHeader title="Laboratory Results" />

      <Caption>Hematology</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard label="Hemoglobin" value={l.hematology.hemoglobin} />
        <StatCard label="WBC" value={l.hematology.wbc} />
        <StatCard label="Platelets" value={l.hematology.platelets} />
      </div>

      <Caption>Biochemistry</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard label="ALT" value={l.biochemistry.alt} />
        <StatCard label="AST" value={l.biochemistry.ast} />
        <StatCard label="Glucose" value={l.biochemistry.glucose} />
      </div>

      <Caption>Tumor Markers</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {l.tumorMarkers.ca15_3 ? (
          <StatCard label="CA 15-3" value={l.tumorMarkers.ca15_3} />
        ) : null}
      </div>
    </>
  );
}
