import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Caption({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("section-caption mb-3", className)}>{children}</div>;
}
