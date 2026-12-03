import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import {
  db,
  ready,
  newSession,
  sessionAccount,
  tokenHash,
  revoke,
  accountView,
  requireRole,
  visibleState,
  transaction,
  audit,
  portalState,
} from "../src/server/store";
import { hashPassword, verifyPassword } from "../src/server/password";
import { personSchema } from "../src/lib/account-schema";
process.env.PORTAL_DB_PATH = `.local/unit-${process.pid}.sqlite`;
before(async () => {
  await ready();
});
after(() => {
  db().close();
});
test("scrypt usa sal aleatório, não guarda texto puro e rejeita senha incorreta", async () => {
  const password = "Uma senha pessoal de teste 2026!";
  const a = await hashPassword(password);
  const b = await hashPassword(password);
  assert.notEqual(a, b);
  assert.ok(!a.includes(password));
  assert.ok(await verifyPassword(password, a));
  assert.equal(await verifyPassword("incorreta", a), false);
  assert.equal(await verifyPassword(password, "hash inválido"), false);
});
test("sessão guarda somente verificador, expira por inatividade e pode ser revogada", () => {
  const id = "conta-participante-demo";
  const token = newSession(id);
  assert.equal(sessionAccount(token)?.id, id);
  const row = db()
    .prepare("SELECT hash FROM sessions WHERE hash=?")
    .get(tokenHash(token));
  assert.equal(row?.hash, tokenHash(token));
  assert.notEqual(row?.hash, token);
  const beforeCheck = Date.now() - 600001;
  db()
    .prepare("UPDATE sessions SET touched=? WHERE hash=?")
    .run(beforeCheck, tokenHash(token));
  assert.equal(sessionAccount(token, false)?.id, id);
  assert.equal(
    db()
      .prepare("SELECT touched FROM sessions WHERE hash=?")
      .get(tokenHash(token))?.touched,
    beforeCheck,
  );
  db()
    .prepare("UPDATE sessions SET touched=? WHERE hash=?")
    .run(Date.now() - 1800001, tokenHash(token));
  assert.equal(sessionAccount(token), null);
  const second = newSession(id);
  revoke(id);
  assert.equal(sessionAccount(second), null);
});
test("permissão e primeiro acesso são aplicados no servidor e estado público omite vínculos", () => {
  const account = accountView("conta-participante-demo")!;
  assert.throws(() => requireRole(null));
  assert.throws(() => requireRole(account, "admin"));
  assert.throws(() => requireRole(account));
  const stored = portalState();
  stored.registrations[0].enrollment = "000002";
  stored.registrations[0].professionalLinkId = "vinculo-outra-pessoa-demo";
  db()
    .prepare("UPDATE portal SET data=? WHERE id=1")
    .run(JSON.stringify(stored));
  const state = visibleState(account);
  assert.ok(
    state.registrations.every(
      (r) => r.participantId === "ocupacao" && r.school === "",
    ),
  );
  assert.ok(!JSON.stringify(account).includes("scrypt$"));
  assert.ok(
    state.registrations.every(
      (r) => r.enrollment === undefined && r.professionalLinkId === undefined,
    ),
  );
});
test("transação desfaz auditoria e validação impede CPF real no cadastro local", () => {
  assert.throws(() =>
    transaction(() => {
      audit("teste", "rollback_teste", "teste");
      throw new Error("interromper");
    }),
  );
  assert.equal(
    db().prepare("SELECT id FROM audit WHERE action='rollback_teste'").get(),
    undefined,
  );
  assert.equal(
    personSchema.safeParse({ name: "Pessoa real", cpf: "12345678900" }).success,
    false,
  );
});
