import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { ProfileForm } from "@/components/auth-forms";
export default async function Perfil() {
  const account = await requirePage("participante");
  return (
    <AccountFrame account={account} title="Meu perfil">
      <ProfileForm account={account} />
    </AccountFrame>
  );
}
