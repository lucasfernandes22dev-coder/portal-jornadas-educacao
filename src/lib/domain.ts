import {
  DEMO_TODAY,
  demoEvents,
  demoRegistrations,
  institutions,
} from "../data/demo";
import type {
  PortalAction,
  PortalEvent,
  PortalState,
  Registration,
} from "./types";

export function initialState(): PortalState {
  return {
    events: structuredClone(demoEvents),
    registrations: structuredClone(demoRegistrations),
    notice: "",
  };
}
export function seats(event: PortalEvent, registrations: Registration[]) {
  return Math.max(
    0,
    event.capacity -
      registrations.filter(
        (r) => r.eventId === event.id && r.status === "inscrito",
      ).length,
  );
}
export function eventStatus(event: PortalEvent, registrations: Registration[]) {
  if (
    event.closed ||
    event.registrationEnd < DEMO_TODAY ||
    event.date < DEMO_TODAY
  )
    return "Inscrições encerradas";
  if (event.registrationStart > DEMO_TODAY) return "Em breve";
  return seats(event, registrations) > 0
    ? "Inscrições abertas"
    : "Vagas esgotadas";
}
export function registrationError(
  event: PortalEvent | undefined,
  registration: Registration,
  registrations: Registration[],
) {
  if (!event) return "Evento não encontrado.";
  if (eventStatus(event, registrations) !== "Inscrições abertas")
    return "Este evento não está recebendo inscrições.";
  if (
    registrations.some(
      (r) =>
        r.eventId === event.id &&
        r.participantId === registration.participantId &&
        r.status === "inscrito",
    )
  )
    return "Você já tem uma inscrição ativa neste evento.";
  const city = institutions
    .find((g) => g.gre === registration.gre)
    ?.cities.find((c) => c.name === registration.city);
  if (!city?.schools.includes(registration.school))
    return "Selecione um vínculo institucional de exemplo válido.";
  if (
    new Set(registration.activityIds).size !== registration.activityIds.length
  )
    return "Atividades duplicadas.";
  for (const id of registration.activityIds) {
    const activity = event.activities.find((a) => a.id === id);
    if (!activity) return "Atividade não encontrada.";
    if (
      registrations.filter(
        (r) =>
          r.eventId === event.id &&
          r.status === "inscrito" &&
          r.activityIds.includes(id),
      ).length >= activity.capacity
    )
      return "Uma atividade selecionada está sem vagas.";
  }
  return "";
}
export function eventError(
  event: PortalEvent,
  registrations: Registration[],
  existing?: PortalEvent,
) {
  if (
    [event.title, event.description, event.location, event.program, event.speakers]
      .some((value) => !value.trim())
  )
    return "Preencha título, descrição, local, programação e equipe com conteúdo fictício.";
  const dates = [event.date, event.registrationStart, event.registrationEnd];
  if (
    dates.some((value) => {
      const parsed = new Date(`${value}T12:00:00Z`);
      return (
        !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
        Number.isNaN(parsed.getTime()) ||
        parsed.toISOString().slice(0, 10) !== value
      );
    })
  )
    return "Informe datas válidas para o evento e para as inscrições.";
  if (
    event.registrationStart > event.registrationEnd ||
    event.registrationEnd > event.date
  )
    return "O início das inscrições deve vir antes do término, e o término deve ser até a data do evento.";
  if (
    ![event.time, event.endTime].every((value) =>
      /^([01]\d|2[0-3]):[0-5]\d$/.test(value),
    ) ||
    event.time >= event.endTime
  )
    return "O encerramento deve ser posterior ao início do evento. Informe horários válidos.";
  if (
    !Number.isInteger(event.capacity) ||
    event.capacity < 1 ||
    event.capacity > 10000
  )
    return "A capacidade deve ser um número inteiro entre 1 e 10000.";
  const active = registrations.filter(
    (r) => r.eventId === event.id && r.status === "inscrito",
  );
  if (event.capacity < active.length)
    return "A capacidade não pode ser menor que a quantidade de inscritos ativos.";
  const city = institutions
    .find((g) => g.gre === event.gre)
    ?.cities.find((c) => c.name === event.city);
  if (!city?.schools.includes(event.school))
    return "Selecione um vínculo institucional de exemplo válido.";
  if (new Set(event.activities.map((a) => a.id)).size !== event.activities.length)
    return "As oficinas precisam ter identificadores distintos.";
  for (const activity of event.activities) {
    if (
      ![activity.id, activity.title, activity.time, activity.speaker].every(
        (value) => value.trim(),
      )
    )
      return "Preencha nome, horário e formador fictício de cada oficina.";
    if (
      !Number.isInteger(activity.capacity) ||
      activity.capacity < 1 ||
      activity.capacity > 10000
    )
      return "As vagas de cada oficina devem ser um número inteiro entre 1 e 10000.";
  }
  for (const activity of existing?.activities || []) {
    const used = active.filter((r) => r.activityIds.includes(activity.id)).length;
    const next = event.activities.find((a) => a.id === activity.id);
    if (used && (!next || next.capacity < used))
      return "Uma atividade com inscritos ativos não pode ser removida ou ter capacidade menor que suas inscrições.";
  }
  return "";
}
export function portalReducer(
  state: PortalState,
  action: PortalAction,
): PortalState {
  if (action.type === "reset") return initialState();
  if (action.type === "cancel")
    return {
      ...state,
      registrations: state.registrations.map((r) =>
        r.id === action.id ? { ...r, status: "cancelado" } : r,
      ),
      notice: "Inscrição demonstrativa cancelada.",
    };
  if (action.type === "save-event") {
    const event = action.event;
    const error = eventError(
      event,
      state.registrations,
      state.events.find((e) => e.id === event.id),
    );
    if (error) return { ...state, notice: error };
    return {
      ...state,
      events: state.events.some((e) => e.id === event.id)
        ? state.events.map((e) => (e.id === event.id ? event : e))
        : [...state.events, event],
      notice: "Evento demonstrativo salvo na base local.",
    };
  }
  const error = registrationError(
    state.events.find((e) => e.id === action.registration.eventId),
    action.registration,
    state.registrations,
  );
  return error
    ? { ...state, notice: error }
    : {
        ...state,
        registrations: [...state.registrations, action.registration],
        notice: "Inscrição demonstrativa realizada. Nenhum e-mail foi enviado.",
      };
}
export function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));
}
export function csvCell(value: string) {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}
