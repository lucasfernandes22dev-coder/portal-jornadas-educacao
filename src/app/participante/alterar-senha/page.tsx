import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { PasswordForm } from "@/components/auth-forms";
import { safeReturnPath } from "@/lib/return-path";
export default async function Senha({
  searchParams,
}: {
  searchParams: Promise<{ proximo?: string | string[] }>;
}) {
  const account = await requirePage("participante", true);
  return (
    <AccountFrame account={account} title="Senha de acesso">
      <PasswordForm
        account={account}
        returnPath={safeReturnPath((await searchParams).proximo)}
      />
    </AccountFrame>
  );
}
