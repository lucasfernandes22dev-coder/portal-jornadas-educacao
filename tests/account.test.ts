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
  destination,
  mutatePortal,
} from "../src/server/store";
import { seats } from "../src/lib/domain";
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
  const legacy = { ...account, mustChange: false, confirmed: false };
  assert.equal(requireRole(legacy, "participante"), legacy);
  assert.equal(destination(legacy), "/participante/perfil");
  assert.equal(destination(account), "/participante/alterar-senha");
  const stored = portalState();
  stored.registrations[0].enrollment = "000002";
  stored.registrations[0].professionalLinkId = "vinculo-outra-pessoa-demo";
  stored.registrations.push({
    ...stored.registrations[0],
    id: "inscricao-propria-legada",
    participantId: account.personId,
    professionalLinkId: account.links[0].id,
    enrollment: account.links[0].enrollment,
  });
  db()
    .prepare("UPDATE portal SET data=? WHERE id=1")
    .run(JSON.stringify(stored));
  const state = visibleState(account);
  assert.ok(
    state.registrations.every(
      (r) => r.participantId === "ocupacao" && r.school === "",
    ),
  );
  const own = visibleState(legacy).registrations.find(
    (r) => r.id === "inscricao-propria-legada",
  );
  assert.equal(own?.professionalLinkId, account.links[0].id);
  assert.equal(own?.enrollment, "000001");
  assert.equal(accountView(account.id)?.confirmed, false);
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

test("cancelamento conserva registro e auditoria, libera vaga e permite só uma reinscrição ativa", () => {
  const account = {
    ...accountView("conta-participante-demo")!,
    mustChange: false,
  };
  const state = portalState();
  const event = state.events[0];
  const available = seats(event, state.registrations);
  const registration = {
    ...state.registrations[0],
    id: "ciclo-inscricao-original",
    participantId: account.personId,
    professionalLinkId: account.links[0].id,
    eventId: event.id,
    activityIds: [event.activities[0].id],
    status: "inscrito" as const,
  };
  mutatePortal(account, { type: "register", registration });
  assert.equal(seats(event, portalState().registrations), available - 1);
  mutatePortal(account, { type: "cancel", id: registration.id });
  assert.equal(seats(event, portalState().registrations), available);
  assert.equal(
    portalState().registrations.find((r) => r.id === registration.id)?.status,
    "cancelado",
  );
  assert.equal(
    db()
      .prepare(
        "SELECT COUNT(*) AS n FROM audit WHERE action='portal_cancel' AND target=?",
      )
      .get(registration.id)?.n,
    1,
  );
  const renewed = { ...registration, id: "ciclo-inscricao-renovada" };
  mutatePortal(account, { type: "register", registration: renewed });
  assert.throws(() =>
    mutatePortal(account, {
      type: "register",
      registration: { ...renewed, id: "ciclo-duplicada" },
    }),
  );
  const final = portalState().registrations;
  assert.equal(
    final.filter(
      (r) =>
        r.participantId === account.personId &&
        r.eventId === event.id &&
        r.status === "inscrito",
    ).length,
    1,
  );
  assert.equal(
    final.find((r) => r.id === registration.id)?.status,
    "cancelado",
  );
  assert.equal(
    visibleState(accountView("conta-admin-demo")!).registrations.find(
      (r) => r.id === registration.id,
    )?.status,
    "cancelado",
  );
  assert.equal(seats(event, final), available - 1);
});
