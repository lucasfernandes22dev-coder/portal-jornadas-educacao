import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import {
  db,
  ready,
  accountView,
  portalState,
  mutatePortal,
} from "../src/server/store";
import {
  participantRecords,
  ownCertificate,
  privateCertificateFile,
} from "../src/server/participant-records";
import {
  recordYears,
  recordYear,
  initialRecordYear,
  currentParticipantYear,
} from "../src/lib/participant-records";
process.env.PORTAL_DB_PATH = `.local/records-unit-${process.pid}.sqlite`;
before(async () => {
  await ready();
});
after(() => db().close());

test("anos iniciais, ano atual e expansão histórica não exigem reconstruir a interface", () => {
  const account = {
    ...accountView("conta-participante-demo")!,
    mustChange: false,
  };
  const records = participantRecords(account);
  assert.deepEqual(recordYears(records), [2025, 2026, 2027]);
  assert.equal(initialRecordYear(recordYears(records), 2026), 2026);
  assert.equal(currentParticipantYear(new Date("2027-01-01T01:00:00Z")), 2026);
  assert.equal(recordYear({ date: "2026-02-30" }), null);
  assert.equal(recordYear({ date: "" }), null);
  const dynamic = { ...records[0], id: "futuro", date: "2029-01-20" };
  assert.deepEqual(
    recordYears([...records, dynamic]),
    [2025, 2026, 2027, 2029],
  );
  assert.equal(
    initialRecordYear(recordYears([...records, dynamic]), 2029),
    2029,
  );
});

test("histórico por CPF preserva snapshot, não precisa de inscrição e respeita titular explícito", () => {
  const account = {
    ...accountView("conta-participante-demo")!,
    mustChange: false,
  };
  const insert = db().prepare(
    "INSERT INTO participant_history(id,personId,cpf,registrationId,themeId,journeyName,eventTitle,edition,eventDate,location,participation,professionalSnapshot,createdAt) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)",
  );
  const snapshot = JSON.stringify({
    enrollment: "000087",
    school: "Escola original de teste",
  });
  insert.run(
    "own",
    null,
    account.cpf,
    null,
    "paz",
    "Jornada original",
    "Evento original",
    "Edição original",
    "2025-02-10",
    "Local original",
    "confirmada",
    snapshot,
    new Date().toISOString(),
  );
  insert.run(
    "other",
    "outra-pessoa-demo",
    account.cpf,
    null,
    "paz",
    "Jornada alheia",
    "Registro alheio",
    "",
    "2025-03-10",
    "",
    "confirmada",
    "{}",
    new Date().toISOString(),
  );
  const records = participantRecords(account);
  const historical = records.find((r) => r.id === "historico:own")!;
  assert.equal(historical.registrationId, null);
  assert.equal(historical.title, "Evento original");
  assert.equal(historical.edition, "Edição original");
  assert.equal(historical.location, "Local original");
  assert.equal(historical.certificate, null);
  assert.equal(
    records.some((r) => r.title === "Registro alheio"),
    false,
  );
  assert.equal(
    db()
      .prepare(
        "SELECT professionalSnapshot FROM participant_history WHERE id='own'",
      )
      .get()?.professionalSnapshot,
    snapshot,
  );
  assert.equal(ownCertificate(account, "inexistente"), null);
  assert.equal(privateCertificateFile("../portal.sqlite"), null);
  assert.equal(privateCertificateFile("C:\\secret.pdf"), null);
  assert.throws(() => participantRecords({ ...account, mustChange: true }));
  assert.throws(() => participantRecords(accountView("conta-admin-demo")!));
  const state = portalState();
  const registration = state.registrations.find(
    (r) => r.participantId === account.personId,
  )!;
  const event = state.events.find((e) => e.id === registration.eventId)!;
  event.activities = [
    {
      id: "atividade-original",
      title: "Oficina original",
      time: "09:00",
      speaker: "Formador Exemplo",
      capacity: 10,
    },
  ];
  registration.activityIds = ["atividade-original"];
  db()
    .prepare("UPDATE portal SET data=? WHERE id=1")
    .run(JSON.stringify(state));
  insert.run(
    "linked",
    account.personId,
    account.cpf,
    registration.id,
    "paz",
    "Jornada original",
    "Título histórico original",
    "Edição original",
    "2026-11-20",
    "Local original",
    "confirmada",
    snapshot,
    new Date().toISOString(),
  );
  const linked = participantRecords(account).filter(
    (r) => r.registrationId === registration.id,
  );
  assert.equal(linked.length, 1);
  assert.deepEqual(linked[0].activities, ["Oficina original"]);
  assert.equal(linked[0].professional?.school, registration.school);
  assert.equal(linked[0].title, "Título histórico original");
  mutatePortal(account, { type: "cancel", id: registration.id });
  assert.equal(
    participantRecords(account).some(
      (r) =>
        r.registrationId === registration.id || r.id === "historico:linked",
    ),
    false,
  );
  assert.equal(
    portalState().registrations.find((r) => r.id === registration.id)?.status,
    "cancelado",
  );
  assert.equal(
    db()
      .prepare(
        "SELECT professionalSnapshot FROM participant_history WHERE id='linked'",
      )
      .get()?.professionalSnapshot,
    snapshot,
  );
  assert.equal(
    participantRecords(account).find((r) => r.id === "historico:own")?.title,
    "Evento original",
  );
});
