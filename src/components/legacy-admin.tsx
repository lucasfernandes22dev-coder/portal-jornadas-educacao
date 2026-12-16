"use client";
import Link from "next/link";
import { useState } from "react";
import {
  Download,
  Plus,
  CalendarDays,
  UsersRound,
  BookOpen,
} from "lucide-react";
import type { AccountView } from "@/lib/account-types";
import { csvCell, eventStatus, formatDate } from "@/lib/domain";
import { EventEditor } from "@/components/event-editor";
import { usePortal } from "@/components/portal-provider";
import { EmptyState } from "@/components/ui";
import { can } from "@/lib/permissions";
import {JourneyEditor} from "./journeys/journey-editor";
import {answerText} from "@/lib/journeys/registration-config";
export function LegacyAdmin({ participants,initialEventId="" }: { participants: AccountView[];initialEventId?:string }) {
  const { state, dispatch, account } = usePortal();
  const createAllowed = !!account && can(account.role, "events:create");
  const restoreAllowed=!!account&&can(account.role,"events:restore");
  const exportAllowed = !!account && can(account.role, "registrations:export");
  const [editor, setEditor] = useState<string | null>(null);
  const [filter, setFilter] = useState(initialEventId);
  const [status, setStatus] = useState("");
  const [resetConfirm, setResetConfirm] = useState(false);
  const [cancelId, setCancelId] = useState("");
  const registrations = state.registrations.filter(
    (r) =>
      (!filter || r.eventId === filter) && (!status || r.status === status),
  );
  const active = state.registrations.filter((r) => r.status === "inscrito");
  function download() {
    const rows = [
      [
        "Inscrição fictícia",
        "Evento fictício",
        "Participante fictício",
        "Status",
        "GRE de exemplo",
        "Município fictício",
        "Escola de exemplo",
        "Atividades",
        "Respostas complementares",
      ],
      ...registrations.map((r) => [
        r.id,
        state.events.find((e) => e.id === r.eventId)?.title || "",
        participants.find((p) => p.personId === r.participantId)?.name ||
          "Participante de exemplo",
        r.status,
        r.gre,
        r.city,
        r.school,
        r.activityIds
          .map(
            (id) =>
              state.events
                .find((e) => e.id === r.eventId)
                ?.activities.find((a) => a.id === id)?.title || "",
          )
          .join(" | "),
        (r.answers||[]).map(answer=>`${answer.title}: ${answerText(answer)}`).join("\n"),
      ]),
    ];
    const url = URL.createObjectURL(
      new Blob(
        ["\uFEFF" + rows.map((row) => row.map(csvCell).join(";")).join("\r\n")],
        { type: "text/csv;charset=utf-8;" },
      ),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "inscricoes-ficticias.csv";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <div className="legacy-admin">
      {initialEventId&&<><Link className="text-link" href="/admin/jornadas">Voltar à Gestão de Formações</Link><h2>Inscritos do evento</h2><p role="status">{state.notice}</p></>}
      {!initialEventId&&<>
      <h2>Eventos e inscrições de exemplo</h2>
      <p className="notice">
        Ambiente local autenticado. Eventos e inscrições ficam na base deste
        computador. Não use dados reais.
      </p>
      <div className="stats-grid">
        <div>
          <CalendarDays />
          <strong>{state.events.length}</strong>
          <span>Eventos fictícios</span>
        </div>
        <div>
          <BookOpen />
          <strong>{active.length}</strong>
          <span>Inscrições ativas fictícias</span>
        </div>
        <div>
          <UsersRound />
          <strong>{new Set(active.map((r) => r.participantId)).size}</strong>
          <span>Participantes únicos fictícios</span>
        </div>
      </div>
      <p className="small muted">
        Inscrições e participantes únicos são contagens distintas. Participações
        presenciais não são apuradas nesta etapa.
      </p>
      <div role="status" className="muted mb-6">
        {state.notice}
      </div>
      <div className="section-heading">
        <h2>Eventos demonstrativos</h2>
        {createAllowed && <button
          className="button button-small"
          onClick={() => setEditor("novo")}
        >
          <Plus size={17} />
          Novo evento
        </button>}
      </div>
      {editor !== null && (state.events.find(e=>e.id===editor)?.journey?<JourneyEditor key={editor} initial={state.events.find(e=>e.id===editor)!}/>:
        <EventEditor
          key={editor}
          existing={state.events.find((e) => e.id === editor)}
          onClose={() => setEditor(null)}
        />
      )}
      <div className="table-wrap">
        <table>
          <caption className="sr-only">
            Gestão de eventos demonstrativos
          </caption>
          <thead>
            <tr>
              <th>Evento</th>
              <th>Data</th>
              <th>Inscrições / vagas</th>
              <th>Situação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {state.events.map((e) => (
              <tr key={e.id}>
                <td>
                  <Link href={`/eventos/${e.id}`}>{e.title}</Link>
                  <span className="field-help">
                    {e.activities.length
                      ? `${e.activities.length} oficinas`
                      : "Sem atividades internas"}
                  </span>
                </td>
                <td>{formatDate(e.date)}</td>
                <td>
                  {active.filter((r) => r.eventId === e.id).length} /{" "}
                  {e.capacity}
                </td>
                <td>{eventStatus(e, state.registrations)}</td>
                <td>
                  <button
                    className="text-link"
                    aria-label={`Editar ${e.title}`}
                    onClick={() => setEditor(e.id)}
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </>}
      <section className="section" id="inscricoes">
        <div className="section-heading">
          <h2>Inscrições fictícias</h2>
          {exportAllowed && <button
            className="button button-outline button-small"
            disabled={!registrations.length}
            onClick={download}
          >
            <Download size={17} />
            Exportar CSV fictício
          </button>}
        </div>
        <div className="filter-grid mb-6">
          <label>
            Filtrar por evento
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">Todos os eventos</option>
              {state.events.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Filtrar por status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">Todos os status</option>
              <option value="inscrito">Inscrito</option>
              <option value="cancelado">Cancelado</option>
            </select>
          </label>
        </div>
        {registrations.length ? (
          <div className="table-wrap">
            <table>
              <caption className="sr-only">
                Lista de inscrições fictícias
              </caption>
              <thead>
                <tr>
                  <th>Participante</th>
                  <th>Evento</th>
                  <th>Vínculo de exemplo</th>
                  <th>Status</th>
                  <th>Gestão</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((r) => (
                  <tr key={r.id}>
                    <td>
                      {participants.find((p) => p.personId === r.participantId)
                        ?.name || "Participante de exemplo"}
                      {!!r.answers?.length&&<details><summary className="text-link">Respostas da inscrição</summary><dl>{r.answers.map(answer=><div key={answer.id}><dt>{answer.title}</dt><dd style={{whiteSpace:"pre-line"}}>{answerText(answer)}</dd></div>)}</dl></details>}
                    </td>
                    <td>
                      {state.events.find((e) => e.id === r.eventId)?.title}
                    </td>
                    <td>
                      {r.gre}
                      <span className="field-help">{r.school}</span>
                    </td>
                    <td>
                      {r.status === "inscrito" ? "Inscrito" : "Cancelado"}
                    </td>
                    <td>
                      {r.status === "inscrito" &&
                        (cancelId === r.id ? (
                          <div className="button-row">
                            <button
                              className="text-link"
                              onClick={() => {
                                dispatch({ type: "cancel", id: r.id });
                                setCancelId("");
                              }}
                            >
                              Confirmar cancelamento
                            </button>
                            <button
                              className="text-link"
                              onClick={() => setCancelId("")}
                            >
                              Manter
                            </button>
                          </div>
                        ) : (
                          <button
                            className="text-link"
                            onClick={() => setCancelId(r.id)}
                          >
                            Cancelar
                          </button>
                        ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="Nenhuma inscrição neste filtro.">
            Selecione outro evento ou simule uma inscrição na agenda pública.
          </EmptyState>
        )}
      </section>
      {restoreAllowed && !initialEventId&& <div className="reset-panel">
        <p className="muted">
          Restaure os exemplos para começar uma nova rodada de validação.
        </p>
        {resetConfirm ? (
          <div className="button-row">
            <button
              className="button button-danger"
              onClick={() => {
                dispatch({ type: "reset" });
                setResetConfirm(false);
                setEditor(null);
                setFilter("");
                setStatus("");
              }}
            >
              Confirmar restauração
            </button>
            <button
              className="text-link"
              onClick={() => setResetConfirm(false)}
            >
              Manter alterações
            </button>
          </div>
        ) : (
          <button
            className="button button-outline"
            onClick={() => setResetConfirm(true)}
          >
            Restaurar demonstração
          </button>
        )}
      </div>}
    </div>
  );
}
