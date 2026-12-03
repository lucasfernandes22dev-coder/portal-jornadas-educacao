import { z } from "zod";
import { randomUUID } from "node:crypto";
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
  revoke,
  saveLinks,
  saveProfile,
  transaction,
} from "@/server/store";
import { personSchema } from "@/lib/account-schema";
import { hashPassword, temporaryPassword } from "@/server/password";
import { previewFile } from "@/server/participant-import";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    requireRole(await currentAccount(), "admin");
    const id = new URL(request.url).searchParams.get("id");
    if (id) {
      const account = accountView(id);
      if (!account || account.role !== "participante")
        throw new AccessError("Cadastro não encontrado.", 404);
      return Response.json(
        { account, audit: accountAudit(id) },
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
    let actor = requireRole(await currentAccount(), "admin");
    if (request.headers.get("content-type")?.includes("multipart/form-data")) {
      checkOrigin(request);
      if (Number(request.headers.get("content-length") || 0) > 550000)
        throw new AccessError("Arquivo muito grande.", 413);
      const form = await request.formData();
      const file = form.get("file");
      if (!(file instanceof File))
        throw new AccessError("Selecione um arquivo.");
      const people = await previewFile(file);
      requireRole(await currentAccount(), "admin");
      return Response.json({ people }, { headers: noStore });
    }
    const body = await jsonBody(request);
    if (body.action === "create" || body.action === "import") {
      const people = z
        .array(personSchema)
        .min(1)
        .max(50)
        .parse(body.action === "create" ? [body.person] : body.people);
      if (new Set(people.map((p) => p.cpf)).size !== people.length)
        throw new AccessError("CPFs duplicados na importação.");
      const prepared: {
        person: z.infer<typeof personSchema>;
        password: string;
        hash: string;
        id: string;
        personId: string;
      }[] = [];
      // Sequencial para limitar memória do scrypt durante importações.
      for (const person of people) {
        const password = temporaryPassword();
        prepared.push({
          person,
          password,
          hash: await hashPassword(password),
          id: randomUUID(),
          personId: randomUUID(),
        });
      }
      actor = requireRole(await currentAccount(), "admin");
      transaction(() => {
        for (const p of prepared) {
          if (
            db().prepare("SELECT id FROM people WHERE cpf=?").get(p.person.cpf)
          )
            throw new AccessError(
              "CPF já cadastrado. Edite o cadastro existente.",
            );
          const v = p.person;
          const now = new Date().toISOString();
          db()
            .prepare("INSERT INTO people VALUES(?,?,?,?,?,?,?,?)")
            .run(
              p.personId,
              v.cpf,
              v.name,
              v.email,
              v.phone,
              v.academic,
              v.nationality,
              v.gender,
            );
          db()
            .prepare("INSERT INTO accounts VALUES(?,?,?,?,?,?,?,?,?,?,?)")
            .run(
              p.id,
              p.personId,
              "participante",
              "ativo",
              p.hash,
              1,
              0,
              null,
              now,
              now,
              null,
            );
          saveLinks(
            p.personId,
            v.links.map((l) => ({ ...l, id: "" })),
          );
          audit(
            actor.id,
            body.action === "import"
              ? "participante_importado"
              : "participante_criado",
            p.id,
          );
        }
      });
      return Response.json(
        {
          accounts: prepared.map((p) => ({
            id: p.id,
            name: p.person.name,
            cpf: p.person.cpf,
            password: p.password,
          })),
          message:
            "Cadastros criados. As senhas temporárias aparecem somente nesta resposta.",
        },
        { headers: noStore },
      );
    }
    const id = z.string().max(100).parse(body.id);
    const target = accountView(id);
    if (!target || target.role !== "participante")
      throw new AccessError("Cadastro não encontrado.", 404);
    if (body.action === "update") {
      const v = personSchema.parse(body.person);
      if (v.cpf !== target.cpf)
        throw new AccessError(
          "CPF não pode ser alterado. Ele identifica a pessoa.",
        );
      for (const l of v.links)
        if (l.id && !target.links.some((old) => old.id === l.id))
          throw new AccessError("Vínculo não autorizado.", 403);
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
      actor = requireRole(await currentAccount(), "admin");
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
          .prepare("UPDATE accounts SET status=?,updatedAt=? WHERE id=?")
          .run(
            body.action === "block" ? "bloqueado" : "ativo",
            new Date().toISOString(),
            id,
          );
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
      { account: accountView(id), audit: accountAudit(id) },
      { headers: noStore },
    );
  } catch (e) {
    return apiError(e);
  }
}
