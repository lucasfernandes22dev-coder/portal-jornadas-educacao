import { RegistrationForm } from "@/components/registration-form";
import { requirePage } from "@/server/auth";
export default async function Inscricao({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const account = await requirePage("participante");
  const { id } = await params;
  return <RegistrationForm eventId={id} account={account} />;
}
