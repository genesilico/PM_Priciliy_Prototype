import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface StatCardProps {
  label: string;
  value: ReactNode;
  subValue?: ReactNode;
  className?: string;
}

export function StatCard({ label, value, subValue, className }: StatCardProps) {
  return (
    <div className={cn("surface p-4", className)}>
      <div className="section-caption">{label}</div>
      <div className="mt-2 text-base font-semibold text-ink">{value}</div>
      {subValue ? <div className="mt-1 text-xs text-ink-muted">{subValue}</div> : null}
    </div>
  );
}
