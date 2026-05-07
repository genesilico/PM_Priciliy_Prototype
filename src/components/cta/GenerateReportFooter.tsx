"use client";

import { useRouter } from "next/navigation";
import { Wand2 } from "lucide-react";
import { useReportStore } from "@/state/reportStore";

export function GenerateReportFooter({ patientId }: { patientId: string }) {
  const router = useRouter();
  const reportGenerated = useReportStore((s) => s.reportGenerated);
  const generate = useReportStore((s) => s.generate);

  const onGenerate = () => {
    generate();
    router.push(`/patient/${patientId}/recommendations`);
  };

  return (
    <div className="sticky bottom-0 z-20 bg-white border-t border-line">
      <div className="px-6 py-4 flex items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-ink">
            Ready to generate the AI report?
          </div>
          <div className="text-xs text-ink-muted mt-0.5">
            Review and annotate all sections above, then generate the Precily
            Report to unlock recommendations.
          </div>
        </div>
        <button
          type="button"
          onClick={onGenerate}
          className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
        >
          <Wand2 className="h-4 w-4" />
          {reportGenerated ? "Regenerate Precily Report" : "Generate Precily Report"}
        </button>
      </div>
    </div>
  );
}
