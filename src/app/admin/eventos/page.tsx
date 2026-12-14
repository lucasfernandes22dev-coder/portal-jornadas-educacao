import { requirePagePermission } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { LegacyAdmin } from "@/components/legacy-admin";
import { listAccounts } from "@/server/store";
// Gerenciamento existente conservado para desenvolvimento posterior, fora do menu.
export default async function EventosAdministrativos({searchParams}:{searchParams:Promise<{evento?:string}>}) {
  const account = await requirePagePermission("events:read");
  const eventId=String((await searchParams).evento||"").slice(0,100);
  return (
    <AccountFrame account={account} title={eventId?"Inscritos":"Gestão das jornadas"}>
      <LegacyAdmin key={eventId} participants={listAccounts()} initialEventId={eventId}/>
    </AccountFrame>
  );
}
