import { redirect } from "next/navigation";

export default function PatientIndex({ params }: { params: { id: string } }) {
  redirect(`/patient/${params.id}/context/pipeline`);
}
