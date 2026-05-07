"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import type { ReactNode } from "react";
import { useReportStore } from "@/state/reportStore";

export function ReportLockGuard({
  patientId,
  children,
}: {
  patientId: string;
  children: ReactNode;
}) {
  const reportGenerated = useReportStore((s) => s.reportGenerated);

  if (!reportGenerated) {
    return (
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="surface max-w-md w-full p-8 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-zinc-100 flex items-center justify-center text-ink-muted">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-ink">
            Report not yet generated
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Review the Patient Context sections, then click{" "}
            <span className="font-semibold">Generate Precily Report</span> to
            unlock recommendations and reasoning.
          </p>
          <Link
            href={`/patient/${patientId}/context/pipeline`}
            className="mt-5 inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Back to Patient Context
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
