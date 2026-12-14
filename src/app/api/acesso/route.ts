import { z } from "zod";
import {
  currentAccount,
  jsonBody,
  apiError,
  noStore,
  setSession,
  clearSession,
  clientAddress,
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
  transaction,
  AccessError,
} from "@/server/store";
import { hashPassword, verifyPassword } from "@/server/password";
import {
  loginSchema,
  normalizeCpf,
  passwordSchema,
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
        clientAddress(request),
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
      const current = requireRole(await currentAccount(), undefined, true);
      if (current.id !== account.id || current.role !== account.role)
        throw new AccessError("A sessão mudou. Entre novamente.", 401);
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
      await setSession(newSession(account.id, account.role));
    } else if (["confirm", "profile", "links"].includes(body.action)) {
      throw new AccessError(
        "Dados cadastrais e vínculos são gerenciados exclusivamente pela administração.",
        403,
      );
    } else throw new AccessError("Operação não encontrada.", 404);
    const updated = accountView(account.id, account.role)!;
    return Response.json(
      { account: updated, next: destination(updated) },
      { headers: noStore },
    );
  } catch (error) {
    return apiError(error);
  }
}
