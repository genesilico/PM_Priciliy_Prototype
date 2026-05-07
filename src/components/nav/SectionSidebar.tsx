"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  AlertCircle,
  ChevronRight,
  Database,
  FlaskConical,
  GitBranch,
  Heart,
  LineChart,
  Link as LinkIcon,
  Microscope,
  Shield,
  TestTube,
  User,
} from "lucide-react";
import type { ComponentType } from "react";
import { cn } from "@/lib/cn";

interface Item {
  label: string;
  segment: string;
  icon: ComponentType<{ className?: string }>;
}

const ITEMS: Item[] = [
  { label: "Pipeline Status", segment: "pipeline", icon: Database },
  { label: "Demographics", segment: "demographics", icon: User },
  { label: "Diagnosis & Tumor Biology", segment: "diagnosis", icon: Activity },
  { label: "Performance & Comorbidities", segment: "performance", icon: Heart },
  { label: "Genomics", segment: "genomics", icon: GitBranch },
  { label: "Expression & Pathways", segment: "expression", icon: LineChart },
  { label: "Immune Contexture", segment: "immune", icon: Shield },
  { label: "Pathology & Radiology", segment: "pathology", icon: Microscope },
  { label: "Laboratory Results", segment: "labs", icon: TestTube },
  { label: "Treatment History", segment: "treatments", icon: FlaskConical },
  { label: "Toxicity & Response", segment: "toxicity", icon: AlertCircle },
  { label: "Drug Predictions", segment: "drugs", icon: LinkIcon },
];

export function SectionSidebar({ patientId }: { patientId: string }) {
  const pathname = usePathname();
  return (
    <aside className="w-64 shrink-0 border-r border-line bg-white">
      <div className="px-4 py-4 sticky top-[112px]">
        <div className="section-caption mb-3 px-2">Sections</div>
        <ul className="space-y-1">
          {ITEMS.map((item) => {
            const href = `/patient/${patientId}/context/${item.segment}`;
            const active = pathname === href;
            const Icon = item.icon;
            return (
              <li key={item.segment}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
                    active
                      ? "bg-zinc-100 text-ink font-medium"
                      : "text-ink-muted hover:bg-zinc-50 hover:text-ink",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="flex-1 truncate">{item.label}</span>
                  {active ? <ChevronRight className="h-4 w-4" /> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
