import { cn } from "@/lib/cn";

interface ScoreBarProps {
  score: number; // 0-10
  className?: string;
}

export function ScoreBar({ score, className }: ScoreBarProps) {
  const pct = Math.max(0, Math.min(100, score * 10));
  const tone =
    score >= 8
      ? "bg-emerald-500"
      : score >= 6
        ? "bg-amber-500"
        : score >= 3
          ? "bg-orange-500"
          : "bg-rose-500";
  return (
    <div className={cn("w-full h-2 rounded-full bg-zinc-100", className)}>
      <div
        className={cn("h-2 rounded-full", tone)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
