import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { ParticipantRegistrations } from "@/components/participant-registrations";
export default async function Historico() {
  const account = await requirePage("participante");
  return (
    <AccountFrame account={account} title="Histórico de participações">
      <ParticipantRegistrations account={account} historyOnly />
    </AccountFrame>
  );
}
