import { requirePagePermission } from "@/server/auth";
import { listAccounts } from "@/server/store";
import { AccountFrame } from "@/components/account-frame";
import { ParticipantManager } from "@/components/participant-manager";
import { can } from "@/lib/permissions";
export default async function Participantes() {
  const account = await requirePagePermission("participants:read");
  return (
    <AccountFrame account={account} title="Gestão de participantes">
      <ParticipantManager initial={listAccounts()} readOnly={!can(account.role, "participants:update")} />
    </AccountFrame>
  );
}
