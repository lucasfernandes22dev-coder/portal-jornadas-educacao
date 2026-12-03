import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { PasswordForm } from "@/components/auth-forms";
export default async function Senha() {
  const account = await requirePage("participante", true);
  return (
    <AccountFrame account={account} title="Senha de acesso">
      <PasswordForm account={account} />
    </AccountFrame>
  );
}
