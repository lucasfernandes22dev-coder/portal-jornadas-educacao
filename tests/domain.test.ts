import test from "node:test";
import assert from "node:assert/strict";
import {
  csvCell,
  eventError,
  eventStatus,
  initialState,
  portalReducer,
  registrationError,
  seats,
} from "../src/lib/domain";
import { demoProfile } from "../src/data/demo";
import type { Registration } from "../src/lib/types";
import {settingsFor} from "../src/lib/journeys/model";
function registration(): Registration {
  const state = initialState();
  return {
    ...state.registrations[0],
    id: "teste",
    eventId: state.events[0].id,
    participantId: demoProfile.id,
    activityIds: ["escuta"],
  };
}
test("inscrição preserva vínculo, impede duplicidade e cancelamento libera vaga", () => {
  const state = initialState();
  const event = state.events[0];
  const item = registration();
  const next = portalReducer(state, { type: "register", registration: item });
  assert.equal(seats(event, next.registrations), 79);
  assert.equal(next.registrations.at(-1)?.school, item.school);
  assert.equal(
    portalReducer(next, {
      type: "register",
      registration: { ...item, id: "repetida" },
    }).registrations.length,
    next.registrations.length,
  );
  const canceled = portalReducer(next, { type: "cancel", id: item.id });
  assert.equal(seats(event, canceled.registrations), 80);
  assert.equal(
    registrationError(event, { ...item, id: "nova" }, canceled.registrations),
    "",
  );
  assert.equal(state.registrations.length, 2);
});
test("evento lotado, encerrado e futuro bloqueiam inscrição", () => {
  const state = initialState();
  assert.equal(
    eventStatus(state.events[3], state.registrations),
    "Vagas esgotadas",
  );
  assert.equal(
    eventStatus(state.events[4], state.registrations),
    "Inscrições encerradas",
  );
  assert.equal(
    eventStatus({ ...state.events[0], registrationStart: "2026-12-05" }, []),
    "Em breve",
  );
  assert.match(
    registrationError(
      state.events[3],
      { ...registration(), eventId: state.events[3].id },
      state.registrations,
    ),
    /não está recebendo/,
  );
});
test("valida restrição configurada, oficina inexistente, duplicada e esgotada", () => {
  const state = initialState();
  const event = state.events[0];
  assert.match(
    registrationError(
      {...event,journey:{...settingsFor(event),restrictions:{...settingsFor(event).restrictions,school:event.school}}},
      { ...registration(), school: "Escola de outra GRE" },
      [],
    ),
    /elegível/,
  );
  assert.match(
    registrationError(
      event,
      { ...registration(), activityIds: ["inválida"] },
      [],
    ),
    /não encontrada/,
  );
  assert.match(
    registrationError(
      event,
      { ...registration(), activityIds: ["escuta", "escuta"] },
      [],
    ),
    /duplicadas/,
  );
  const occupied = [{ ...registration(), participantId: "outra" }];
  assert.match(
    registrationError(
      { ...event, activities: [{ ...event.activities[0], capacity: 1 }] },
      registration(),
      occupied,
    ),
    /sem vagas/,
  );
});
test("eventos independentes não exigem atividades e reinício descarta alterações", () => {
  const state = initialState();
  const event = state.events[1];
  const next = portalReducer(state, {
    type: "register",
    registration: { ...registration(), eventId: event.id, activityIds: [] },
  });
  assert.equal(next.registrations.length, 3);
  assert.deepEqual(portalReducer(next, { type: "reset" }), initialState());
});
test("edição preserva inscrições e rejeita datas ou capacidade inconsistentes", () => {
  const state = initialState();
  const event = state.events[0];
  const next = portalReducer(state, {
    type: "save-event",
    event: { ...event, title: "Novo título fictício" },
  });
  assert.equal(next.events[0].title, "Novo título fictício");
  assert.deepEqual(next.registrations, state.registrations);
  assert.deepEqual(
    portalReducer(state, {
      type: "save-event",
      event: { ...event, registrationEnd: "2027-01-01" },
    }).events,
    state.events,
  );
  const occupied = portalReducer(state, {
    type: "register",
    registration: registration(),
  });
  assert.equal(
    portalReducer(occupied, {
      type: "save-event",
      event: { ...event, capacity: 0 },
    }).events[0].capacity,
    80,
  );
});
test("CSV escapa aspas e neutraliza fórmulas de planilha", () => {
  assert.equal(csvCell('="teste"'), '"\'=\"\"teste\"\""');
  assert.equal(csvCell("Evento; exemplo"), '"Evento; exemplo"');
});
test("edição mantém oficinas ocupadas até o cancelamento das inscrições", () => {
  const initial = initialState();
  const occupied = portalReducer(initial, { type: "register", registration: registration() });
  const second = portalReducer(occupied, {
    type: "register",
    registration: { ...registration(), id: "segunda", participantId: "outro-exemplo" },
  });
  const event = second.events[0];
  for (const activities of [
    event.activities.filter((a) => a.id !== "escuta"),
    event.activities.map((a) => a.id === "escuta" ? { ...a, capacity: 1 } : a),
  ]) {
    const result = portalReducer(second, { type: "save-event", event: { ...event, activities } });
    assert.deepEqual(result.events, second.events);
    assert.deepEqual(result.registrations, second.registrations);
    assert.match(result.notice, /inscritos ativos/);
  }
  const canceled = portalReducer(
    portalReducer(second, { type: "cancel", id: "teste" }),
    { type: "cancel", id: "segunda" },
  );
  const saved = portalReducer(canceled, {
    type: "save-event",
    event: { ...event, activities: [] },
  });
  assert.equal(saved.events[0].activities.length, 0);
  assert.equal(saved.registrations.filter((r) => r.eventId === event.id).length, 2);
});
test("cadastro rejeita conteúdo vazio, datas inexistentes e vínculos inconsistentes", () => {
  const state = initialState();
  const event = state.events[0];
  assert.match(eventError({ ...event, title: "   " }, []), /Preencha/);
  assert.match(eventError({ ...event, date: "2026-02-30" }, []), /datas válidas/);
  assert.match(eventError({ ...event, time: "25:00" }, []), /horários válidos/);
  assert.match(eventError({ ...event, school: "Escola de outra GRE" }, []), /vínculo/);
  for (const capacity of [0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, 10001]) {
    assert.match(eventError({ ...event, capacity }, []), /número inteiro/);
    assert.match(eventError({ ...event, activities: [{ ...event.activities[0], capacity }] }, []), /número inteiro/);
  }
  assert.match(eventError({ ...event, activities: [event.activities[0], event.activities[0]] }, []), /distintos/);
  assert.match(eventError({ ...event, activities: [{ ...event.activities[0], title: " " }] }, []), /oficina/);
  assert.equal(eventError(event, state.registrations, event), "");
});
