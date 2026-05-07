import { Check } from "lucide-react";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Chip } from "@/components/primitives/Chip";
import { patient } from "@/data/patient";

export default function PipelineStatusPage() {
  return (
    <>
      <SectionHeader title="Pipeline Status" />

      <div className="surface px-5 py-3 mb-6 flex items-center gap-6 flex-wrap text-xs font-mono text-ink-muted">
        <span>
          <span className="text-ink-faint mr-1">Schema:</span>
          {patient.schema.schema}
        </span>
        <span className="text-line">·</span>
        <span>
          <span className="text-ink-faint mr-1">Context Version:</span>
          {patient.schema.contextVersion}
        </span>
        <span className="text-line">·</span>
        <span>
          <span className="text-ink-faint mr-1">Curated:</span>
          {patient.schema.curated}
        </span>
      </div>

      <div className="surface overflow-hidden">
        <div className="grid grid-cols-[1fr_auto] px-5 py-3 border-b border-line section-caption">
          <span>Pipeline</span>
          <span>Status</span>
        </div>
        <ul className="divide-y divide-line">
          {patient.pipeline.map((stage) => (
            <li
              key={stage.name}
              className="grid grid-cols-[1fr_auto] items-center px-5 py-3"
            >
              <span className="text-sm text-ink">{stage.name}</span>
              <Chip
                tone="success"
                icon={<Check className="h-3 w-3" />}
              >
                {stage.status}
              </Chip>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
