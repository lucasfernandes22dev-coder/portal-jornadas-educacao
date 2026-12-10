import { requirePagePermission } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { LegacyAdmin } from "@/components/legacy-admin";
import { listAccounts } from "@/server/store";
// Gerenciamento existente conservado para desenvolvimento posterior, fora do menu.
export default async function EventosAdministrativos() {
  const account = await requirePagePermission("events:read");
  return (
    <AccountFrame account={account} title="Gestão das jornadas">
      <LegacyAdmin participants={listAccounts()} />
    </AccountFrame>
  );
}
