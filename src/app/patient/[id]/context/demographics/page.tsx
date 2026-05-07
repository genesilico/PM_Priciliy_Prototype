import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatCard } from "@/components/primitives/StatCard";
import { patient } from "@/data/patient";

export default function DemographicsPage() {
  const d = patient.demographics;
  return (
    <>
      <SectionHeader title="Demographics" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Age" value={d.age} />
        <StatCard label="Gender" value={d.gender} />
        <StatCard label="Ethnicity" value={d.ethnicity} />
        <StatCard label="Country" value={d.country} />
        {d.menopausalStatus ? (
          <StatCard label="Menopausal Status" value={d.menopausalStatus} />
        ) : null}
      </div>
    </>
  );
}
