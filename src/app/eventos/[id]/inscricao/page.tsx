import { RegistrationForm } from "@/components/registration-form";
import { requirePage } from "@/server/auth";
export default async function Inscricao({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const account = await requirePage(
    "participante",
    false,
    `/eventos/${id}/inscricao`,
  );
  return <RegistrationForm eventId={id} account={account} />;
}
