"use client";
import { useState, type FormEvent } from "react";
import { institutions } from "@/data/demo";
import { themes } from "@/data/formations";
import type { PortalEvent } from "@/lib/types";
import { eventError } from "@/lib/domain";
import { InstitutionFields } from "./institution-fields";
import { usePortal } from "./portal-provider";
function newEvent(): PortalEvent {
  return {
    id: "",
    title: "",
    themeId: "paz",
    description: "",
    date: "2026-12-22",
    time: "08:00",
    endTime: "17:00",
    location: "",
    modality: "Presencial",
    capacity: 50,
    registrationStart: "2026-12-01",
    registrationEnd: "2026-12-21",
    closed: false,
    gre: institutions[0].gre,
    city: institutions[0].cities[0].name,
    school: institutions[0].cities[0].schools[0],
    program: "08h · Acolhimento\n09h · Encontro formativo",
    speakers: "Equipe Exemplo (fictícia)",
    activities: [],
  };
}
export function EventEditor({
  existing,
  onClose,
}: {
  existing?: PortalEvent;
  onClose: () => void;
}) {
  const { state, dispatch } = usePortal();
  const [event, setEvent] = useState<PortalEvent>(() =>
    existing ? structuredClone(existing) : newEvent(),
  );
  const [error, setError] = useState("");
  function field<K extends keyof PortalEvent>(key: K, value: PortalEvent[K]) {
    setEvent((e) => ({ ...e, [key]: value }));
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = eventError(event, state.registrations, existing);
    if (message) {
      setError(message);
      return;
    }
    const failure = await dispatch({
      type: "save-event",
      event: { ...event, id: event.id || `evento-${crypto.randomUUID()}` },
    });
    if (failure) {
      setError(failure);
      return;
    }
    onClose();
  }
  return (
    <section className="form-card editor" aria-label="Editor de evento">
      <div className="flex-between">
        <h2>
          {existing
            ? "Editar evento demonstrativo"
            : "Novo evento demonstrativo"}
        </h2>
        <button className="text-link" onClick={onClose}>
          Fechar editor
        </button>
      </div>
      <p className="notice">
        Use apenas títulos, locais, equipes e conteúdo fictícios. Tudo permanece
        na base local. Não inclua dados pessoais reais.
      </p>
      <form onSubmit={submit}>
        <div className="form-grid">
          <label className="span-2">
            Título *
            <input
              required
              maxLength={160}
              value={event.title}
              onChange={(e) => field("title", e.target.value)}
            />
          </label>
          <label>
            Formação *
            <select
              value={event.themeId}
              onChange={(e) =>
                field("themeId", e.target.value as PortalEvent["themeId"])
              }
            >
              {themes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Modalidade *
            <select
              value={event.modality}
              onChange={(e) =>
                field("modality", e.target.value as PortalEvent["modality"])
              }
            >
              <option>Presencial</option>
              <option>Online</option>
            </select>
          </label>
          <label>
            Data do evento *
            <input
              required
              type="date"
              value={event.date}
              onChange={(e) => field("date", e.target.value)}
            />
          </label>
          <label>
            Capacidade *
            <input
              required
              type="number"
              min={1}
              max={10000}
              value={event.capacity}
              onChange={(e) => field("capacity", Number(e.target.value))}
            />
          </label>
          <label>
            Horário inicial *
            <input
              required
              type="time"
              value={event.time}
              onChange={(e) => field("time", e.target.value)}
            />
          </label>
          <label>
            Horário final *
            <input
              required
              type="time"
              value={event.endTime}
              onChange={(e) => field("endTime", e.target.value)}
            />
          </label>
          <label>
            Início das inscrições *
            <input
              required
              type="date"
              value={event.registrationStart}
              onChange={(e) => field("registrationStart", e.target.value)}
            />
          </label>
          <label>
            Fim das inscrições *
            <input
              required
              type="date"
              value={event.registrationEnd}
              onChange={(e) => field("registrationEnd", e.target.value)}
            />
          </label>
          <label className="span-2">
            Local fictício *
            <input
              required
              maxLength={200}
              value={event.location}
              onChange={(e) => field("location", e.target.value)}
            />
          </label>
          <InstitutionFields
            value={event}
            onChange={(value) => setEvent((e) => ({ ...e, ...value }))}
          />
          <label className="span-2">
            Descrição *
            <textarea
              required
              maxLength={2000}
              value={event.description}
              onChange={(e) => field("description", e.target.value)}
            />
          </label>
          <label className="span-2">
            Programação *
            <textarea
              required
              maxLength={3000}
              value={event.program}
              onChange={(e) => field("program", e.target.value)}
            />
            <span className="field-help">Uma linha por momento do evento.</span>
          </label>
          <label className="span-2">
            Equipe formadora fictícia *
            <input
              required
              maxLength={300}
              value={event.speakers}
              onChange={(e) => field("speakers", e.target.value)}
            />
          </label>
        </div>
        <fieldset>
          <legend>Atividades internas opcionais</legend>
          <p className="muted small">
            Sem atividades, a inscrição será direta no evento. Atividades com
            inscritos ativos precisam ser preservadas.
          </p>
          {event.activities.map((a, i) => (
            <div className="activity-card" key={a.id}>
              <div className="form-grid">
                {(["title", "time", "speaker"] as const).map((key, j) => (
                  <label key={key}>
                    {
                      [
                        "Nome da oficina *",
                        "Horário demonstrativo *",
                        "Formador fictício *",
                      ][j]
                    }
                    <input
                      required
                      maxLength={150}
                      value={a[key]}
                      onChange={(e) =>
                        field(
                          "activities",
                          event.activities.map((item, index) =>
                            index === i
                              ? { ...item, [key]: e.target.value }
                              : item,
                          ),
                        )
                      }
                    />
                  </label>
                ))}
                <label>
                  Vagas da oficina *
                  <input
                    type="number"
                    required
                    min={1}
                    max={10000}
                    value={a.capacity}
                    onChange={(e) =>
                      field(
                        "activities",
                        event.activities.map((item, index) =>
                          index === i
                            ? { ...item, capacity: Number(e.target.value) }
                            : item,
                        ),
                      )
                    }
                  />
                </label>
              </div>
              <button
                type="button"
                className="text-link"
                onClick={() =>
                  field(
                    "activities",
                    event.activities.filter((item) => item.id !== a.id),
                  )
                }
              >
                Remover oficina
              </button>
            </div>
          ))}
          <button
            type="button"
            className="button button-outline button-small"
            onClick={() =>
              field("activities", [
                ...event.activities,
                {
                  id: `atividade-${crypto.randomUUID()}`,
                  title: "",
                  time: "14:00–15:00",
                  speaker: "Formador Exemplo",
                  capacity: 20,
                },
              ])
            }
          >
            Adicionar oficina
          </button>
        </fieldset>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={event.closed}
            onChange={(e) => field("closed", e.target.checked)}
          />
          <span>Encerrar inscrições manualmente</span>
        </label>
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        <div className="button-row">
          <button className="button" type="submit">
            Salvar evento localmente
          </button>
          <button className="text-link" type="button" onClick={onClose}>
            Descartar edição
          </button>
        </div>
      </form>
    </section>
  );
}
