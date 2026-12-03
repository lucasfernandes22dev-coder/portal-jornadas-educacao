import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { ParticipantImport } from "@/components/participant-import";
export default async function Importar() {
  const account = await requirePage("admin");
  return (
    <AccountFrame account={account} title="Importação de base">
      <ParticipantImport />
    </AccountFrame>
  );
}
