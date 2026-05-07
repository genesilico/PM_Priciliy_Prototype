import { redirect } from "next/navigation";
import { patient } from "@/data/patient";

export default function Home() {
  redirect(`/patient/${patient.id}/context/pipeline`);
}
