import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { LegacyAdmin } from "@/components/legacy-admin";
import { listAccounts } from "@/server/store";
export default async function Admin() {
  const account = await requirePage("admin");
  return (
    <AccountFrame account={account} title="Gestão das jornadas">
      <LegacyAdmin participants={listAccounts()} />
    </AccountFrame>
  );
}
