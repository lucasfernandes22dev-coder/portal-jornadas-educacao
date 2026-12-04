import { AccountFrame } from "@/components/account-frame";
import { requirePage } from "@/server/auth";

export default async function Certificados() {
  const account = await requirePage("participante");
  return (
    <AccountFrame account={account} title="Meus Certificados">
      <div className="empty-state">
        <span
          aria-hidden="true"
          className="inline-block h-[44px] w-[44px] align-middle"
        />
        <h2>Nenhum certificado disponível</h2>
      </div>
    </AccountFrame>
  );
}
