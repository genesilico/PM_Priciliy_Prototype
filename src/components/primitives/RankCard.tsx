"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { Chip } from "@/components/primitives/Chip";
import { ScoreBar } from "@/components/primitives/ScoreBar";

interface RankCardProps {
  rank: number;
  drug: string;
  chips: { label: string; tone: "success" | "warning" | "info" | "neutral" | "danger" | "teal"; variant?: "filled" | "outlined" }[];
  favorability: string;
  score: number;
  confidence: number;
  defaultOpen?: boolean;
  badgeTone?: "default" | "danger";
  children: ReactNode;
}

export function RankCard({
  rank,
  drug,
  chips,
  favorability,
  score,
  confidence,
  defaultOpen,
  badgeTone = "default",
  children,
}: RankCardProps) {
  const [open, setOpen] = useState(!!defaultOpen);

  return (
    <div className="surface overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left px-5 py-4 flex items-center gap-5 hover:bg-zinc-50/60 transition-colors"
      >
        <div
          className={cn(
            "h-9 w-9 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold text-white",
            badgeTone === "danger" ? "bg-rose-500" : "bg-ink",
          )}
        >
          {badgeTone === "danger" ? "⊘" : `#${rank}`}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-base font-semibold text-ink">{drug}</span>
            {chips.map((c) => (
              <Chip
                key={c.label}
                tone={c.tone}
                variant={c.variant ?? "filled"}
              >
                {c.label}
              </Chip>
            ))}
          </div>
          <div className="mt-1 text-xs text-ink-muted">{favorability}</div>
        </div>
        <div className="hidden md:block w-56">
          <div className="flex items-center justify-between text-xs text-ink-muted mb-1">
            <span>Precily Score</span>
            <span className="font-semibold text-ink">{score.toFixed(1)} / 10</span>
          </div>
          <ScoreBar score={score} />
        </div>
        <div className="hidden lg:block text-right w-24">
          <div className="text-[11px] uppercase tracking-caption text-ink-muted">
            Confidence
          </div>
          <div className="text-sm font-semibold text-ink">{confidence}%</div>
        </div>
        <div className="text-ink-muted">
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>
      </button>
      {open ? <div className="border-t border-line bg-zinc-50/40 p-5">{children}</div> : null}
    </div>
  );
}
