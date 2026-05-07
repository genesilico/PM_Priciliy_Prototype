import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Accent = "red" | "orange" | "yellow" | "blue" | "purple" | "teal";

const accentBg: Record<Accent, string> = {
  red: "bg-rose-50 border-rose-200",
  orange: "bg-orange-50 border-orange-200",
  yellow: "bg-amber-50 border-amber-200",
  blue: "bg-blue-50 border-blue-200",
  purple: "bg-violet-50 border-violet-200",
  teal: "bg-teal-50 border-teal-200",
};

const accentText: Record<Accent, string> = {
  red: "text-rose-700",
  orange: "text-orange-700",
  yellow: "text-amber-700",
  blue: "text-blue-700",
  purple: "text-violet-700",
  teal: "text-teal-700",
};

interface TwoColCardProps {
  accent: Accent;
  icon?: ReactNode;
  title: string;
  observation: ReactNode;
  interpretation: ReactNode;
}

export function TwoColCard({
  accent,
  icon,
  title,
  observation,
  interpretation,
}: TwoColCardProps) {
  return (
    <div className={cn("rounded-xl border p-5", accentBg[accent])}>
      <div className={cn("flex items-center gap-2 mb-4", accentText[accent])}>
        {icon}
        <span className="text-sm font-semibold">{title}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="section-caption mb-2">Observation</div>
          <div className="text-sm text-ink">{observation}</div>
        </div>
        <div>
          <div className="section-caption mb-2">Clinical Interpretation</div>
          <div className="text-sm text-ink">{interpretation}</div>
        </div>
      </div>
    </div>
  );
}
