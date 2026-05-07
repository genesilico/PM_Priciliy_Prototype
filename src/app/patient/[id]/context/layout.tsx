import { SectionSidebar } from "@/components/nav/SectionSidebar";
import { GenerateReportFooter } from "@/components/cta/GenerateReportFooter";
import { patient } from "@/data/patient";

export default function ContextLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex flex-1">
        <SectionSidebar patientId={patient.id} />
        <main className="flex-1 px-8 py-8 max-w-[1200px]">{children}</main>
      </div>
      <GenerateReportFooter patientId={patient.id} />
    </div>
  );
}
