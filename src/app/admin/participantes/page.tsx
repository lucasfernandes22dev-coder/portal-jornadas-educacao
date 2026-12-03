import { requirePage } from "@/server/auth";
import { listAccounts } from "@/server/store";
import { AccountFrame } from "@/components/account-frame";
import { ParticipantManager } from "@/components/participant-manager";
export default async function Participantes() {
  const account = await requirePage("admin");
  return (
    <AccountFrame account={account} title="Gestão de participantes">
      <ParticipantManager initial={listAccounts()} />
    </AccountFrame>
  );
}
