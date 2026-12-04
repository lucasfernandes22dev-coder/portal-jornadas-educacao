import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { ParticipantRegistrations } from "@/components/participant-registrations";
import { participantRecords } from "@/server/participant-records";
import { currentParticipantYear } from "@/lib/participant-records";
export default async function Inscricoes() {
  const account = await requirePage("participante");
  return (
    <AccountFrame account={account} title="Minhas Inscrições">
      <ParticipantRegistrations
        initialRecords={participantRecords(account)}
        currentYear={currentParticipantYear()}
      />
    </AccountFrame>
  );
}
