import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import {
  db,
  ready,
  accountView,
  visibleState,
  portalState,
  login,
  exposedDeployment,
  LOGIN_LIMITS,
  AccessError,
} from "../src/server/store";
import { activeCount, seats } from "../src/lib/domain";
import type { Registration } from "../src/lib/types";
// Base isolada; o caminho é lido somente na primeira chamada a db().
process.env.PORTAL_DB_PATH = `.local/hardening-unit-${process.pid}.sqlite`;

before(async () => {
  await ready();
});
after(() => {
  db().close();
});

test("projeção pública agrega ocupação sem dados pessoais e preserva vagas", () => {
  const state = portalState();
  const event = state.events.find((e) => e.id === "dialogos-para-a-paz")!;
  const activity = event.activities[0].id;
  const base = state.registrations[0];
  const synthetic: Registration[] = Array.from({ length: 30 }, (_, i) => ({
    ...base,
    id: `sintetica-${i}`,
    eventId: event.id,
    participantId: `pessoa-sintetica-${i}`,
    enrollment: `matricula-sintetica-${i}`,
    activityIds: i % 2 ? [activity] : [],
    status: i % 10 === 0 ? "cancelado" : "inscrito",
  }));
  db()
    .prepare("UPDATE portal SET data=? WHERE id=1")
    .run(JSON.stringify({ ...state, registrations: [...state.registrations, ...synthetic] }));
  const full = portalState().registrations;
  const anonymous = visibleState(null);
  const rows = anonymous.registrations.filter((r) => r.eventId === event.id);
  assert.ok(rows.length <= 2, "uma linha por combinação de atividades");
  assert.ok(rows.every((r) => r.participantId === "ocupacao" && (r.count ?? 0) >= 1));
  assert.equal(seats(event, anonymous.registrations), seats(event, full));
  assert.equal(
    activeCount(anonymous.registrations, event.id, activity),
    activeCount(full, event.id, activity),
  );
  const text = JSON.stringify(anonymous);
  assert.ok(!text.includes("pessoa-sintetica") && !text.includes("matricula-sintetica"));

  const admin = accountView("conta-admin-demo", "admin")!;
  assert.ok(visibleState(admin).registrations.some((r) => r.id === "sintetica-1"));
  const summary = visibleState(admin, { staffDetails: false });
  assert.ok(!JSON.stringify(summary).includes("matricula-sintetica"));
  assert.equal(seats(event, summary.registrations), seats(event, full));
});

test("CPF inexistente recebe 401 com hash próprio, sem depender da conta de exemplo", async () => {
  await assert.rejects(
    login("00000000777", "Senha incorreta de teste", "participante"),
    (error) => error instanceof AccessError && error.status === 401,
  );
});

test("falhas de um cliente não bloqueiam o mesmo CPF vindo de outro cliente", async () => {
  const cpf = "00000000001";
  for (let i = 0; i < LOGIN_LIMITS.cpfClient; i++)
    await assert.rejects(
      login(cpf, "Senha incorreta de teste", "participante", "203.0.113.10"),
      (error) => error instanceof AccessError && error.status === 401,
    );
  await assert.rejects(
    login(cpf, "Participante@2026!", "participante", "203.0.113.10"),
    (error) => error instanceof AccessError && error.status === 429,
  );
  const other = await login(cpf, "Participante@2026!", "participante", "198.51.100.20");
  assert.equal(other.account.cpf, cpf);
});

test("conta de exemplo só exige troca automática quando o portal é exposto fora do loopback", () => {
  const previous = { origin: process.env.PORTAL_ORIGIN, mode: process.env.PORTAL_TEST_MODE };
  delete process.env.PORTAL_TEST_MODE;
  delete process.env.PORTAL_ORIGIN;
  assert.equal(exposedDeployment(), false);
  process.env.PORTAL_ORIGIN = "https://jornadas.example";
  assert.equal(exposedDeployment(), true);
  process.env.PORTAL_TEST_MODE = "1";
  assert.equal(exposedDeployment(), false);
  if (previous.origin === undefined) delete process.env.PORTAL_ORIGIN;
  else process.env.PORTAL_ORIGIN = previous.origin;
  if (previous.mode === undefined) delete process.env.PORTAL_TEST_MODE;
  else process.env.PORTAL_TEST_MODE = previous.mode;
});
