import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { ProfessionalLinks } from "@/components/professional-links";
export default async function Vinculos() {
  const account = await requirePage("participante");
  return (
    <AccountFrame account={account} title="Meus vínculos profissionais">
      <ProfessionalLinks account={account} />
    </AccountFrame>
  );
}
