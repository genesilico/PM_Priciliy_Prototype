import { PatientHeader } from "@/components/header/PatientHeader";
import { TopTabs } from "@/components/nav/TopTabs";
import { patient } from "@/data/patient";

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <PatientHeader patient={patient} />
      <TopTabs patientId={patient.id} />
      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
}
