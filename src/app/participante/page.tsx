import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { ParticipantRegistrations } from "@/components/participant-registrations";
export default async function Participante() {
  const account = await requirePage("participante");
  return (
    <AccountFrame account={account} title={`Olá, ${account.name}.`}>
      <p className="notice">
        Sessão protegida no servidor. Esta base local contém apenas dados
        fictícios.
      </p>
      <ParticipantRegistrations account={account} overview />
    </AccountFrame>
  );
}
