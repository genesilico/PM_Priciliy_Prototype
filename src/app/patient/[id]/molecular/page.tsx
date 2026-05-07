import {
  Activity,
  Beaker,
  Dna,
  GitBranch,
  ShieldHalf,
} from "lucide-react";
import { ReportLockGuard } from "@/components/guards/ReportLockGuard";
import { PageHeader } from "@/components/primitives/PageHeader";
import { TwoColCard } from "@/components/primitives/TwoColCard";
import { patient } from "@/data/patient";

type Accent = "red" | "orange" | "yellow" | "blue" | "purple";

const meta: Record<
  string,
  { accent: Accent; icon: React.ReactNode; chipBg: string; chipText: string }
> = {
  "Somatic Variants": {
    accent: "red",
    icon: <Dna className="h-4 w-4" />,
    chipBg: "bg-rose-100",
    chipText: "text-rose-700",
  },
  "Copy Number": {
    accent: "orange",
    icon: <GitBranch className="h-4 w-4" />,
    chipBg: "bg-orange-100",
    chipText: "text-orange-700",
  },
  "Pathway Activation": {
    accent: "yellow",
    icon: <Activity className="h-4 w-4" />,
    chipBg: "bg-amber-100",
    chipText: "text-amber-700",
  },
  Pharmacogenomics: {
    accent: "blue",
    icon: <Beaker className="h-4 w-4" />,
    chipBg: "bg-blue-100",
    chipText: "text-blue-700",
  },
  "TME Type": {
    accent: "purple",
    icon: <ShieldHalf className="h-4 w-4" />,
    chipBg: "bg-violet-100",
    chipText: "text-violet-700",
  },
};

export default function MolecularPage() {
  return (
    <ReportLockGuard patientId={patient.id}>
      <main className="flex-1 px-8 py-8 max-w-[1200px] w-full mx-auto">
        <PageHeader
          title="Molecular Landscape Summary"
          description="Integrative view of the biology that shaped the AI recommendations — somatic variants, copy number, pathway activation, pharmacogenomics, and TME context."
        />

        <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2">
          {patient.molecularLandscape.map((card) => {
            const m = meta[card.category];
            return (
              <div
                key={card.category}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap ${m.chipBg} ${m.chipText}`}
              >
                {m.icon}
                {card.category}
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          {patient.molecularLandscape.map((card) => {
            const m = meta[card.category];
            return (
              <TwoColCard
                key={card.category}
                accent={m.accent}
                icon={m.icon}
                title={card.category}
                observation={card.observation}
                interpretation={card.clinicalInterpretation}
              />
            );
          })}
        </div>
      </main>
    </ReportLockGuard>
  );
}
