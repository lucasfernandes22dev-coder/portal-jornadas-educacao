import { AccountFrame } from "@/components/account-frame";
import { CollaboratorManager } from "@/components/collaborator-manager";
import { requirePagePermission } from "@/server/auth";
import { listCollaborators } from "@/server/collaborators";
export default async function Colaboradores() {
  const account = await requirePagePermission("collaborators:read");
  return (
    <AccountFrame account={account} title="Colaboradores">
      <CollaboratorManager initial={listCollaborators()} actorId={account.id} />
    </AccountFrame>
  );
}
