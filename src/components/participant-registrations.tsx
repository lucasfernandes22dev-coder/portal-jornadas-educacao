"use client";
import Link from "next/link";
import { useState } from "react";
import type { AccountView } from "@/lib/account-types";
import { DEMO_TODAY } from "@/data/demo";
import { formatDate } from "@/lib/domain";
import { usePortal } from "./portal-provider";
import { EmptyState } from "./ui";
export function ParticipantRegistrations({
  account,
  historyOnly = false,
  overview = false,
}: {
  account: AccountView;
  historyOnly?: boolean;
  overview?: boolean;
}) {
  const { state, dispatch } = usePortal();
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState("");
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");
  const all = state.registrations
    .filter((r) => r.participantId === account.personId)
    .filter(
      (r) =>
        !historyOnly ||
        (state.events.find((e) => e.id === r.eventId)?.date || "9999") <
          DEMO_TODAY,
    );
  const registrations = all.filter((r) => !filter || r.status === filter);
  return (
    <section>
      {overview && (
        <div className="account-summary">
          <div>
            <strong>{all.filter((r) => r.status === "inscrito").length}</strong>
            <span>Inscrições ativas de exemplo</span>
          </div>
          <div>
            <strong>{all.length}</strong>
            <span>Inscrições no histórico local</span>
          </div>
          <div>
            <strong>{account.links.length}</strong>
            <span>Vínculos profissionais</span>
          </div>
        </div>
      )}
      <div className="section-heading">
        <h2>{historyOnly ? "Eventos anteriores" : "Minhas inscrições"}</h2>
        <Link href="/eventos" className="button button-outline button-small">
          Explorar eventos
        </Link>
      </div>
      {historyOnly && (
        <p className="notice">
          Histórico de inscrições em eventos anteriores. Presença e participação
          efetiva ainda não são registradas; avaliações e certificados são
          módulos futuros.
        </p>
      )}
      <label className="registration-filter">
        Situação da inscrição
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">Todas as situações</option>
          <option value="inscrito">Inscritas</option>
          <option value="cancelado">Canceladas</option>
        </select>
      </label>
      <p role="status">{state.notice}</p>
      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}
      {registrations.length ? (
        registrations.map((r) => {
          const event = state.events.find((e) => e.id === r.eventId);
          return (
            <article key={r.id} className="registration-card">
              <div className="flex-between">
                <span className="eyebrow">INSCRIÇÃO DE EXEMPLO</span>
                <span className="status">
                  {r.status === "inscrito" ? "Inscrito" : "Cancelado"}
                </span>
              </div>
              <h3>
                {event ? (
                  <Link href={`/eventos/${event.id}`}>{event.title}</Link>
                ) : (
                  "Evento indisponível"
                )}
              </h3>
              {event && (
                <p>
                  {formatDate(event.date)} · {event.time}–{event.endTime} ·{" "}
                  {event.modality}
                  <br />
                  {event.location}
                </p>
              )}
              <p className="small muted">
                Vínculo na inscrição: {r.gre} · {r.city} · {r.school}
                <br />
                {r.academic} · {r.representative}
                {r.enrollment && (
                  <>
                    <br />
                    Matrícula na inscrição: {r.enrollment}
                  </>
                )}
              </p>
              <p className="small">
                Atividades:{" "}
                {r.activityIds.length
                  ? r.activityIds
                      .map(
                        (id) =>
                          event?.activities.find((a) => a.id === id)?.title ||
                          "Atividade removida",
                      )
                      .join(", ")
                  : "Sem oficinas selecionadas"}
              </p>
              {r.status === "inscrito" && (
                <div className="button-row">
                  {confirm === r.id ? (
                    <>
                      <span>Confirmar cancelamento?</span>
                      <button
                        className="button button-danger button-small"
                        disabled={pending === r.id}
                        onClick={async () => {
                          setPending(r.id);
                          setError("");
                          const result = await dispatch({
                            type: "cancel",
                            id: r.id,
                          });
                          if (result) setError(result);
                          else setConfirm("");
                          setPending("");
                        }}
                      >
                        Sim, cancelar inscrição
                      </button>
                      <button
                        className="text-link"
                        disabled={pending === r.id}
                        onClick={() => setConfirm("")}
                      >
                        Manter inscrição
                      </button>
                    </>
                  ) : (
                    <button
                      className="text-link"
                      onClick={() => setConfirm(r.id)}
                    >
                      Cancelar inscrição
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })
      ) : (
        <EmptyState
          title={
            filter
              ? "Nenhuma inscrição nesta situação."
              : "Sua próxima jornada começa aqui."
          }
        >
          Explore os eventos disponíveis ou altere o filtro.
        </EmptyState>
      )}
    </section>
  );
}
