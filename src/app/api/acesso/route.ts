import { z } from "zod";
import {
  currentAccount,
  jsonBody,
  apiError,
  noStore,
  setSession,
  clearSession,
  COOKIE,
} from "@/server/auth";
import {
  accountRow,
  accountView,
  audit,
  db,
  destination,
  login,
  newSession,
  ready,
  requireRole,
  revoke,
  revokeToken,
  saveLinks,
  saveProfile,
  transaction,
  AccessError,
} from "@/server/store";
import { hashPassword, verifyPassword } from "@/server/password";
import {
  loginSchema,
  normalizeCpf,
  passwordSchema,
  profileSchema,
  linkSchema,
} from "@/lib/account-schema";
import { cookies } from "next/headers";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json(
    { account: await currentAccount(false) },
    { headers: noStore },
  );
}
export async function POST(request: Request) {
  try {
    const body = await jsonBody(request);
    await ready();
    if (body.action === "login") {
      const input = loginSchema.parse(body);
      const result = await login(
        normalizeCpf(input.cpf),
        input.password,
        input.role,
      );
      const old = (await cookies()).get(COOKIE)?.value;
      if (old) revokeToken(old);
      await setSession(result.token);
      return Response.json(
        { account: result.account, next: destination(result.account) },
        { headers: noStore },
      );
    }
    if (body.action === "logout") {
      const token = (await cookies()).get(COOKIE)?.value;
      if (token) revokeToken(token);
      await clearSession();
      return Response.json({ ok: true }, { headers: noStore });
    }
    const account = requireRole(await currentAccount(), undefined, true);
    if (body.action === "password") {
      const input = z
        .object({
          password: passwordSchema,
          confirmation: z.string(),
          current: z.string().max(128).default(""),
        })
        .parse(body);
      if (input.password !== input.confirmation)
        throw new AccessError("A confirmação da senha não confere.");
      const row = accountRow(account.id)!;
      if (
        !account.mustChange &&
        !(await verifyPassword(input.current, row.hash))
      )
        throw new AccessError("A senha atual não confere.");
      if (await verifyPassword(input.password, row.hash))
        throw new AccessError(
          "Escolha uma senha diferente da atual ou temporária.",
        );
      const hash = await hashPassword(input.password);
      requireRole(await currentAccount(), undefined, true);
      if (accountRow(account.id)?.hash !== row.hash)
        throw new AccessError("A conta foi alterada. Entre novamente.", 401);
      transaction(() => {
        db()
          .prepare(
            "UPDATE accounts SET hash=?,mustChange=0,updatedAt=? WHERE id=?",
          )
          .run(hash, new Date().toISOString(), account.id);
        revoke(account.id);
        audit(account.id, "senha_alterada", account.id);
      });
      await setSession(newSession(account.id));
    } else if (body.action === "confirm" || body.action === "profile") {
      if (account.mustChange)
        throw new AccessError(
          "Altere sua senha antes de conferir o cadastro.",
          403,
        );
      if (body.action === "profile") requireRole(account, "participante");
      else if (account.role !== "participante" || body.privacy !== true)
        throw new AccessError(
          "Leia o aviso de privacidade e confirme a ciência.",
        );
      const profile = profileSchema.parse(body);
      transaction(() => {
        saveProfile(account.personId, profile);
        db()
          .prepare("UPDATE accounts SET confirmed=1,updatedAt=? WHERE id=?")
          .run(new Date().toISOString(), account.id);
        audit(
          account.id,
          body.action === "confirm"
            ? "cadastro_conferido"
            : "perfil_atualizado",
          account.id,
          "Campos cadastrais; aviso local versão 1.",
        );
      });
    } else if (body.action === "links") {
      requireRole(account, "participante");
      const links = z.array(linkSchema).min(1).max(10).parse(body.links);
      if (new Set(links.map((l) => l.enrollment)).size !== links.length)
        throw new AccessError("Matrículas duplicadas.");
      // IDs fornecidos não podem transferir vínculos de outra pessoa.
      for (const link of links)
        if (link.id && !account.links.some((l) => l.id === link.id))
          throw new AccessError("Vínculo não autorizado.", 403);
      transaction(() => {
        saveLinks(
          account.personId,
          links.map((l) => ({ ...l, id: l.id || "" })),
        );
        audit(account.id, "vinculos_atualizados", account.id);
      });
    } else throw new AccessError("Operação não encontrada.", 404);
    const updated = accountView(account.id)!;
    return Response.json(
      { account: updated, next: destination(updated) },
      { headers: noStore },
    );
  } catch (error) {
    return apiError(error);
  }
}
