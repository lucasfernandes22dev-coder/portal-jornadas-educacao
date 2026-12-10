import { randomUUID } from "node:crypto";
import { z } from "zod";
import type { AccountView, CollaboratorView } from "@/lib/account-types";
import {
  collaboratorUpdateSchema,
  createCollaboratorSchema,
  normalizeCpf,
} from "@/lib/account-schema";
import type { Permission } from "@/lib/permissions";
import {
  AccessError,
  accountView,
  audit,
  db,
  requirePermission,
  revoke,
  transaction,
} from "./store";
import { hashPassword, temporaryPassword } from "./password";
import { allowsSyntheticIdentifiers } from "./participant-write";

const query = `SELECT a.id,a.personId,p.cpf,c.name,c.email,c.phone,c.sector,c.teamFunction,
  r.role,r.status,a.mustChange,c.createdAt,c.updatedAt FROM collaborators c
  JOIN accounts a ON a.id=c.accountId JOIN people p ON p.id=a.personId
  JOIN account_roles r ON r.accountId=a.id AND r.role IN ('admin','supervisor')`;
type Row = Omit<CollaboratorView, "mustChange"> & { mustChange: number };
const view = (row: Row): CollaboratorView => ({
  ...row,
  mustChange: !!row.mustChange,
});
export function listCollaborators() {
  return (
    db().prepare(`${query} ORDER BY c.name,c.accountId`).all() as Row[]
  ).map(view);
}
export function collaboratorView(id: string) {
  const row = db().prepare(`${query} WHERE a.id=?`).get(id) as Row | undefined;
  return row ? view(row) : null;
}
const actions: Record<string, Permission> = {
  create: "collaborators:create",
  update: "collaborators:update",
  reset: "collaborators:reset",
  activate: "collaborators:status",
  deactivate: "collaborators:status",
};
function freshAdmin(actor: AccountView, permission: Permission) {
  requirePermission(actor, permission);
  return requirePermission(accountView(actor.id, "admin"), permission);
}
function protectLastAdmin(
  target: CollaboratorView,
  role: CollaboratorView["role"],
  status: CollaboratorView["status"],
) {
  if (
    target.role !== "admin" ||
    target.status !== "ativo" ||
    (role === "admin" && status === "ativo")
  )
    return;
  const count = Number(
    db()
      .prepare(
        "SELECT count(*) AS n FROM account_roles WHERE role='admin' AND status='ativo'",
      )
      .get()?.n,
  );
  if (count <= 1)
    throw new AccessError(
      "Não é possível desativar ou retirar a permissão do último administrador ativo.",
      409,
    );
}
export async function manageCollaborator(
  actor: AccountView,
  body: Record<string, unknown>,
  reauthorize: () => Promise<AccountView>,
) {
  const action = z.string().parse(body.action);
  const permission = actions[action];
  if (!permission) throw new AccessError("Operação não encontrada.", 404);
  freshAdmin(actor, permission);
  if (action === "create") {
    const cpf = normalizeCpf(
      z
        .string()
        .max(24)
        .parse((body.collaborator as Record<string, unknown> | undefined)?.cpf),
    );
    const existing = db()
      .prepare(
        "SELECT a.id,a.personId FROM accounts a JOIN people p ON p.id=a.personId WHERE p.cpf=?",
      )
      .get(cpf) as { id: string; personId: string } | undefined;
    const input = (
      existing
        ? collaboratorUpdateSchema
        : createCollaboratorSchema(allowsSyntheticIdentifiers())
    ).parse(body.collaborator);
    const password = existing ? undefined : temporaryPassword();
    const hash = password ? await hashPassword(password) : undefined;
    const current = requirePermission(await reauthorize(), permission);
    if (current.id !== actor.id)
      throw new AccessError("A sessão mudou. Entre novamente.", 401);
    return transaction(() => {
      freshAdmin(current, permission);
      const latest = db()
        .prepare(
          "SELECT a.id,a.personId FROM accounts a JOIN people p ON p.id=a.personId WHERE p.cpf=?",
        )
        .get(input.cpf) as typeof existing;
      if (latest?.id !== existing?.id)
        throw new AccessError(
          "O cadastro mudou. Consulte a base e tente novamente.",
          409,
        );
      if (latest && collaboratorView(latest.id))
        throw new AccessError(
          "CPF já vinculado a um colaborador. Edite o cadastro existente.",
          409,
        );
      const id = latest?.id || randomUUID(),
        personId = latest?.personId || randomUUID(),
        now = new Date().toISOString();
      if (!latest) {
        db()
          .prepare("INSERT INTO people VALUES(?,?,?,?,?,?,?,?)")
          .run(
            personId,
            input.cpf,
            input.name,
            input.email,
            input.phone,
            "",
            "",
            "",
          );
        db()
          .prepare("INSERT INTO accounts VALUES(?,?,?,?,?,?,?,?,?,?,?)")
          .run(
            id,
            personId,
            input.role,
            "ativo",
            hash!,
            1,
            0,
            null,
            now,
            now,
            null,
          );
      } else {
        // Credencial única preservada; novo acesso exige troca e invalida sessões antigas.
        db()
          .prepare("UPDATE accounts SET mustChange=1,updatedAt=? WHERE id=?")
          .run(now, id);
        revoke(id);
      }
      db()
        .prepare("INSERT INTO account_roles VALUES(?,?,'ativo')")
        .run(id, input.role);
      db()
        .prepare("INSERT INTO collaborators VALUES(?,?,?,?,?,?,?,?)")
        .run(
          id,
          input.name,
          input.email,
          input.phone,
          input.sector,
          input.teamFunction,
          now,
          now,
        );
      audit(
        current.id,
        "colaborador_criado",
        id,
        latest
          ? "Acesso de colaborador adicionado à credencial existente; cadastro institucional preservado."
          : "Nova credencial de colaborador, sem cadastro participante.",
      );
      return {
        collaborator: collaboratorView(id),
        password,
        message: password
          ? "Colaborador criado. Copie a senha temporária agora."
          : "Acesso de colaborador criado. Use a senha vigente; será exigida sua alteração. O cadastro participante foi preservado.",
        actorSessionRevoked: false,
      };
    });
  }
  const id = z.string().min(1).max(100).parse(body.id);
  if (action === "reset" && id === actor.id)
    throw new AccessError(
      "Para alterar sua própria senha, utilize Alterar senha.",
      403,
    );
  const password = action === "reset" ? temporaryPassword() : undefined;
  const hash = password ? await hashPassword(password) : undefined;
  const current = requirePermission(await reauthorize(), permission);
  if (current.id !== actor.id)
    throw new AccessError("A sessão mudou. Entre novamente.", 401);
  return transaction(() => {
    freshAdmin(current, permission);
    const target = collaboratorView(id);
    if (!target) throw new AccessError("Colaborador não encontrado.", 404);
    const now = new Date().toISOString();
    let revoked = false;
    if (action === "update") {
      const input = collaboratorUpdateSchema.parse(body.collaborator);
      if (input.cpf !== target.cpf)
        throw new AccessError("CPF não pode ser alterado.");
      if (input.role !== target.role) freshAdmin(current, "collaborators:role");
      protectLastAdmin(target, input.role, target.status);
      db()
        .prepare(
          "UPDATE collaborators SET name=?,email=?,phone=?,sector=?,teamFunction=?,updatedAt=? WHERE accountId=?",
        )
        .run(
          input.name,
          input.email,
          input.phone,
          input.sector,
          input.teamFunction,
          now,
          id,
        );
      db()
        .prepare(
          "UPDATE account_roles SET role=? WHERE accountId=? AND role IN ('admin','supervisor')",
        )
        .run(input.role, id);
      db()
        .prepare(
          "UPDATE accounts SET role=CASE WHEN role IN ('admin','supervisor') THEN ? ELSE role END,updatedAt=? WHERE id=?",
        )
        .run(input.role, now, id);
      revoked = input.role !== target.role;
      audit(
        current.id,
        revoked ? "perfil_colaborador_alterado" : "colaborador_editado",
        id,
      );
    } else if (action === "reset") {
      db()
        .prepare(
          "UPDATE accounts SET hash=?,mustChange=1,lastReset=?,updatedAt=? WHERE id=?",
        )
        .run(hash!, now, now, id);
      revoked = true;
      audit(current.id, "senha_colaborador_redefinida", id);
    } else {
      const status = action === "deactivate" ? "bloqueado" : "ativo";
      protectLastAdmin(target, target.role, status);
      db()
        .prepare(
          "UPDATE account_roles SET status=? WHERE accountId=? AND role IN ('admin','supervisor')",
        )
        .run(status, id);
      db()
        .prepare("UPDATE collaborators SET updatedAt=? WHERE accountId=?")
        .run(now, id);
      revoked = true;
      audit(
        current.id,
        action === "deactivate"
          ? "colaborador_desativado"
          : "colaborador_reativado",
        id,
      );
    }
    if (revoked) revoke(id);
    return {
      collaborator: collaboratorView(id),
      password,
      actorSessionRevoked: revoked && actor.id === id,
      message: password
        ? "Senha temporária gerada. Copie agora; as sessões anteriores foram encerradas."
        : "Colaborador atualizado.",
    };
  });
}
