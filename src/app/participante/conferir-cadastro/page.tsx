import { redirect } from "next/navigation";
import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { ProfileForm } from "@/components/auth-forms";
export default async function Conferir() {
  const account = await requirePage("participante", true);
  if (account.mustChange) redirect("/participante/alterar-senha");
  return (
    <AccountFrame account={account} title="Conferência cadastral">
      <ProfileForm account={account} confirmation />
    </AccountFrame>
  );
}
