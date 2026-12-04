import { redirect } from "next/navigation";
import { requirePage } from "@/server/auth";
export default async function LegacyParticipantPage() {
  await requirePage("participante");
  redirect("/participante/inscricoes");
}
