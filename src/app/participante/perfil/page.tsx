import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { ParticipantProfile } from "@/components/participant-profile";
export default async function Perfil() {
  const account = await requirePage("participante");
  return (
    <AccountFrame account={account} title="Meu perfil">
      <ParticipantProfile account={account} />
    </AccountFrame>
  );
}
