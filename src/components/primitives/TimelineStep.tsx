import { cn } from "@/lib/cn";

type Accent = "purple" | "red" | "yellow" | "teal" | "blue";

const accentBubble: Record<Accent, string> = {
  purple: "bg-violet-100 text-violet-700 ring-violet-200",
  red: "bg-rose-100 text-rose-700 ring-rose-200",
  yellow: "bg-amber-100 text-amber-700 ring-amber-200",
  teal: "bg-teal-100 text-teal-700 ring-teal-200",
  blue: "bg-blue-100 text-blue-700 ring-blue-200",
};

interface TimelineStepProps {
  index: number;
  module: string;
  data: string;
  finding: string;
  confidence: number;
  accent: Accent;
  isLast?: boolean;
}

export function TimelineStep({
  index,
  module,
  data,
  finding,
  confidence,
  accent,
  isLast,
}: TimelineStepProps) {
  return (
    <li className="relative pl-14 pb-6">
      {!isLast ? (
        <span className="absolute left-[18px] top-9 bottom-0 w-px bg-line" />
      ) : null}
      <span
        className={cn(
          "absolute left-0 top-0 h-9 w-9 rounded-full ring-4 flex items-center justify-center text-sm font-semibold",
          accentBubble[accent],
        )}
      >
        {index}
      </span>
      <div className="surface p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="font-mono text-sm font-semibold text-ink">{module}</div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-caption text-ink-muted">
              Confidence
            </div>
            <div className="text-sm font-semibold text-ink">{confidence}%</div>
          </div>
        </div>
        <div className="mt-2 text-xs">
          <span className="section-caption mr-2">Data:</span>
          <span className="text-ink-muted">{data}</span>
        </div>
        <ul className="mt-3 list-disc pl-5 text-sm text-ink space-y-1">
          <li>{finding}</li>
        </ul>
      </div>
    </li>
  );
}
