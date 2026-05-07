import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatCard } from "@/components/primitives/StatCard";
import { Caption } from "@/components/primitives/Caption";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";

export default function GenomicsPage() {
  const g = patient.genomics;
  return (
    <>
      <SectionHeader title="Genomics" />

      <Caption>Somatic Variants</Caption>
      <div className="surface overflow-x-auto mb-8">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50">
            <tr className="text-left">
              {["Gene", "Variant", "Type", "AF", "Role", "Significance", "Evidence"].map((h) => (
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
            {g.variants.map((v) => (
              <tr key={`${v.gene}-${v.variant}`}>
                <td className="px-4 py-3 font-mono font-semibold text-ink">
                  {v.gene}
                </td>
                <td className="px-4 py-3 font-mono text-ink">{v.variant}</td>
                <td className="px-4 py-3 text-ink-muted">{v.type}</td>
                <td className="px-4 py-3 font-mono">{v.alleleFrequency}%</td>
                <td className="px-4 py-3">
                  <Chip
                    tone={
                      v.role === "Driver"
                        ? "info"
                        : v.role === "Resistance"
                          ? "danger"
                          : "neutral"
                    }
                  >
                    {v.role}
                  </Chip>
                </td>
                <td className="px-4 py-3">
                  <Chip tone="success" variant="outlined">
                    {v.significance}
                  </Chip>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-ink-muted">
                  {v.evidence}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Caption>Molecular Markers</Caption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="TMB" value={`${g.tmb} mut/Mb`} />
        <StatCard
          label="TMB Interpretation"
          value={
            <Chip
              tone={
                g.tmbInterpretation === "High"
                  ? "danger"
                  : g.tmbInterpretation === "Intermediate"
                    ? "warning"
                    : "neutral"
              }
            >
              {g.tmbInterpretation}
            </Chip>
          }
        />
        <StatCard label="MSI" value={g.msi} />
      </div>
    </>
  );
}
