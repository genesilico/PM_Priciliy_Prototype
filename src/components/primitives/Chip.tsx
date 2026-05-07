import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export type ChipTone =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "teal"
  | "purple";

export type ChipVariant = "filled" | "outlined";

const toneFilled: Record<ChipTone, string> = {
  success: "bg-status-successBg text-emerald-700",
  warning: "bg-status-warningBg text-amber-700",
  danger: "bg-status-dangerBg text-rose-700",
  info: "bg-status-infoBg text-blue-700",
  neutral: "bg-zinc-100 text-zinc-700",
  teal: "bg-teal-100 text-teal-700",
  purple: "bg-violet-100 text-violet-700",
};

const toneOutlined: Record<ChipTone, string> = {
  success: "border-emerald-300 text-emerald-700",
  warning: "border-amber-300 text-amber-700",
  danger: "border-rose-300 text-rose-700",
  info: "border-blue-300 text-blue-700",
  neutral: "border-zinc-300 text-zinc-600",
  teal: "border-teal-300 text-teal-700",
  purple: "border-violet-300 text-violet-700",
};

interface ChipProps {
  children: ReactNode;
  tone?: ChipTone;
  variant?: ChipVariant;
  className?: string;
  icon?: ReactNode;
}

export function Chip({
  children,
  tone = "neutral",
  variant = "filled",
  className,
  icon,
}: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        variant === "filled" ? toneFilled[tone] : `border ${toneOutlined[tone]}`,
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
