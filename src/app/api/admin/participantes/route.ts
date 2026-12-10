import { z } from "zod";
import {
  currentAccount,
  jsonBody,
  checkOrigin,
  apiError,
  noStore,
} from "@/server/auth";
import {
  AccessError,
  accountAudit,
  accountView,
  audit,
  db,
  listAccounts,
  requireRole,
  requirePermission,
  revoke,
  saveLinks,
  saveProfile,
  transaction,
} from "@/server/store";
import { personUpdateSchema, existingPersonImportSchema, normalizeCpf } from "@/lib/account-schema";
import { can, type Permission } from "@/lib/permissions";
import { hashPassword, temporaryPassword } from "@/server/password";
import { previewFile, commitImport } from "@/server/participant-import";
import {
  serverPersonSchema,
  preparePeople,
  insertPreparedPeople,
} from "@/server/participant-write";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    const actor = requirePermission(await currentAccount(), "participants:read");
    const id = new URL(request.url).searchParams.get("id");
    if (id) {
      const account = accountView(id, "participante");
      if (!account || account.role !== "participante")
        throw new AccessError("Cadastro não encontrado.", 404);
      return Response.json(
        { account, ...(can(actor.role, "participants:update") ? { audit: accountAudit(id) } : {}) },
        { headers: noStore },
      );
    }
    return Response.json({ accounts: listAccounts() }, { headers: noStore });
  } catch (e) {
    return apiError(e);
  }
}
export async function POST(request: Request) {
  try {
    const multipart = request.headers
      .get("content-type")
      ?.includes("multipart/form-data");
    let actor = requireRole(await currentAccount(!multipart));
    if (request.headers.get("content-type")?.includes("multipart/form-data")) {
      checkOrigin(request);
      requirePermission(actor, "participants:import");
      if (Number(request.headers.get("content-length") || 0) > 5_500_000)
        throw new AccessError("Arquivo muito grande.", 413);
      const form = await request.formData();
      const file = form.get("file");
      if (!(file instanceof File))
        throw new AccessError("Selecione um arquivo.");
      const preview = await previewFile(file, actor);
      requirePermission(await currentAccount(false), "participants:import");
      return Response.json(preview, { headers: noStore });
    }
    const body = await jsonBody(request);
    const operations: Record<string, Permission> = {
      import: "participants:import", create: "participants:create", update: "participants:update",
      reset: "participants:reset", block: "participants:status", unblock: "participants:status",
    };
    if (!operations[body.action]) throw new AccessError("Operação não encontrada.", 404);
    actor = requirePermission(await currentAccount(), operations[body.action]);
    if (body.action === "import") {
      if (body.confirmed !== true)
        throw new AccessError(
          "Confirme explicitamente os registros válidos da prévia.",
        );
      const token = z.string().max(100).parse(body.token);
      const result = await commitImport(token, actor, async () =>
        requirePermission(await currentAccount(), "participants:import"),
      );
      return Response.json(result, { headers: noStore });
    }
    if (body.action === "create") {
      const cpf = normalizeCpf(z.string().max(24).parse(body.person?.cpf));
      const known = db().prepare("SELECT id FROM people WHERE cpf=?").get(cpf);
      const person = (known ? existingPersonImportSchema : serverPersonSchema()).parse(body.person);
      const prepared = await preparePeople([person]);
      actor = requirePermission(await currentAccount(), "participants:create");
      let reusedCredential = false;
      const accounts = transaction(() => {
        const existing = db().prepare("SELECT a.id,a.personId FROM accounts a JOIN people p ON p.id=a.personId WHERE p.cpf=?").get(person.cpf) as { id: string; personId: string } | undefined;
        if (existing) {
          if (accountView(existing.id, "participante")) throw new AccessError("CPF já cadastrado. Edite o cadastro existente.", 409);
          if (!db().prepare("SELECT 1 FROM collaborators WHERE accountId=?").get(existing.id)) throw new AccessError("CPF já cadastrado. Revise o cadastro existente.", 409);
          // Habilitação individual explícita; importador nunca faz essa associação automaticamente.
          saveProfile(existing.personId, person);
          db().prepare("UPDATE people SET name=? WHERE id=?").run(person.name, existing.personId);
          saveLinks(existing.personId, person.links.map((link) => ({ ...link, id: "" })));
          db().prepare("INSERT INTO account_roles VALUES(?,'participante','ativo')").run(existing.id);
          db().prepare("UPDATE accounts SET mustChange=1,updatedAt=? WHERE id=?").run(new Date().toISOString(), existing.id);
          revoke(existing.id);
          audit(actor.id, "participante_habilitado", existing.id, "Vínculo participante adicionado individualmente; credencial e perfil de colaborador preservados.");
          reusedCredential = true;
          return [{ id: existing.id, name: person.name, cpf: person.cpf, password: "" }];
        }
        return insertPreparedPeople(actor, prepared);
      });
      return Response.json(
        {
          accounts,
          reusedCredential,
          message: reusedCredential ? "Cadastro participante habilitado. Use a senha vigente; será exigida sua alteração. O perfil de colaborador foi preservado." : "Conta criada; senha temporária exibida uma única vez.",
        },
        { headers: noStore },
      );
    }
    const id = z.string().max(100).parse(body.id);
    const target = accountView(id, "participante");
    if (!target || target.role !== "participante")
      throw new AccessError("Cadastro não encontrado.", 404);
    if (body.action === "update") {
      const v = personUpdateSchema.parse(body.person);
      if (v.cpf !== target.cpf)
        throw new AccessError(
          "CPF não pode ser alterado. Ele identifica a pessoa.",
        );
      for (const l of v.links)
        if (l.id && !target.links.some((old) => old.id === l.id))
          throw new AccessError("Vínculo não autorizado.", 403);
      if (target.links.length + v.links.filter((link) => !link.id).length > 50)
        throw new AccessError("Limite de 50 vínculos por pessoa.");
      transaction(() => {
        saveProfile(target.personId, v);
        db()
          .prepare("UPDATE people SET name=? WHERE id=?")
          .run(v.name, target.personId);
        saveLinks(
          target.personId,
          v.links.map((l) => ({ ...l, id: l.id || "" })),
        );
        db()
          .prepare("UPDATE accounts SET updatedAt=? WHERE id=?")
          .run(new Date().toISOString(), id);
        audit(
          actor.id,
          "participante_editado",
          id,
          "Nome, contatos, formação e vínculos; CPF preservado.",
        );
      });
    } else if (body.action === "reset") {
      const password = temporaryPassword();
      const hash = await hashPassword(password);
      actor = requirePermission(await currentAccount(), "participants:reset");
      transaction(() => {
        const now = new Date().toISOString();
        db()
          .prepare(
            "UPDATE accounts SET hash=?,mustChange=1,lastReset=?,updatedAt=? WHERE id=?",
          )
          .run(hash, now, now, id);
        revoke(id);
        audit(actor.id, "senha_redefinida", id);
      });
      return Response.json(
        {
          password,
          message: "Senha temporária gerada. Sessões anteriores encerradas.",
        },
        { headers: noStore },
      );
    } else if (body.action === "block" || body.action === "unblock") {
      transaction(() => {
        db()
          .prepare("UPDATE account_roles SET status=? WHERE accountId=? AND role='participante'")
          .run(body.action === "block" ? "bloqueado" : "ativo", id);
        db().prepare("UPDATE accounts SET updatedAt=? WHERE id=?").run(new Date().toISOString(), id);
        revoke(id);
        audit(
          actor.id,
          body.action === "block" ? "acesso_bloqueado" : "acesso_desbloqueado",
          id,
        );
      });
    } else throw new AccessError("Operação não encontrada.", 404);
    // Nunca retornar hashes ou senhas pessoais.
    return Response.json(
      { account: accountView(id, "participante"), audit: accountAudit(id) },
      { headers: noStore },
    );
  } catch (e) {
    if (e instanceof z.ZodError)
      return apiError(new AccessError(e.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")));
    if (e instanceof Error && e.message.includes("UNIQUE constraint failed: links."))
      return apiError(new AccessError("Vínculo ou matrícula já cadastrado para esta pessoa. Revise os vínculos existentes.", 409));
    return apiError(e);
  }
}
