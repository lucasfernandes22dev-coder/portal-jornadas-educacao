"use client";
import Link from "next/link";
import { useId, useState, useMemo, type KeyboardEvent } from "react";
import {
  initialRecordYear,
  recordYear,
  recordYears,
  type ParticipantRecord,
} from "@/lib/participant-records";
import { formatDate } from "@/lib/domain";
import { usePortal } from "./portal-provider";
import { EmptyState } from "./ui";
import {editionClass} from "./journeys/edition-art";
import {editionStyle} from "@/lib/journeys/identity";
import {JourneyCover} from "./journeys/journey-cover";
import coverStyles from "./journeys/cover.module.css";

export function ParticipantRegistrations({
  initialRecords,
  currentYear,
}: {
  initialRecords: ParticipantRecord[];
  currentYear: number;
}) {
  const { state, dispatch } = usePortal();
  const editions=useMemo(()=>new Map(state.events.map(event=>[event.id,event])),[state.events]);
  const [records, setRecords] = useState(
    initialRecords.filter(
      (record) => record.registrationStatus !== "cancelado",
    ),
  );
  // Mantém a aba selecionada acessível ao cancelar o último registro daquele ano.
  const years = recordYears(initialRecords).map(String);
  if (initialRecords.some((r) => recordYear(r) === null))
    years.push("sem-data");
  const [year, setYear] = useState(
    String(initialRecordYear(recordYears(initialRecords), currentYear)),
  );
  const [filter, setFilter] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState("");
  const [error, setError] = useState("");
  const tabsId = useId();
  const visible = records.filter(
    (r) =>
      r.registrationStatus !== "cancelado" &&
      (recordYear(r) === null
        ? year === "sem-data"
        : String(recordYear(r)) === year) &&
      (!filter ||
        (filter === "historico"
          ? !r.registrationStatus
          : r.registrationStatus === filter)),
  );

  function selectYear(value: string) {
    setYear(value);
    setConfirm("");
  }
  function navigateYear(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % years.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + years.length) % years.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = years.length - 1;
    else return;
    event.preventDefault();
    selectYear(years[next]);
    document.getElementById(`${tabsId}-tab-${years[next]}`)?.focus();
  }
  async function cancel(record: ParticipantRecord) {
    if (!record.registrationId) return;
    setPending(record.id);
    setError("");
    try {
      const failure = await dispatch({
        type: "cancel",
        id: record.registrationId,
      });
      if (failure) throw new Error(failure);
      setRecords((current) =>
        current.filter((item) => item.registrationId !== record.registrationId),
      );
      setConfirm("");
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setPending("");
    }
  }

  return (
    <section>
      <div className="section-heading">
        <h2>Seus registros por ano</h2>
        <Link className="button button-outline button-small" href="/eventos">
          Explorar eventos
        </Link>
      </div>
      <p className="small muted">
        Consulte suas inscrições e participações registradas por ano.
      </p>
      <div
        className="participant-years"
        role="tablist"
        aria-label="Ano dos registros"
      >
        {years.map((value, index) => (
          <button
            key={value}
            id={`${tabsId}-tab-${value}`}
            role="tab"
            aria-selected={value === year}
            aria-controls={`${tabsId}-panel`}
            tabIndex={value === year ? 0 : -1}
            onClick={() => selectYear(value)}
            onKeyDown={(event) => navigateYear(event, index)}
          >
            {value === "sem-data" ? "Sem data" : value}
          </button>
        ))}
      </div>
      <label className="registration-filter">
        Situação da inscrição
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="">Todas as situações</option>
          <option value="inscrito">Inscritas</option>
          <option value="historico">Histórico sem inscrição no portal</option>
        </select>
      </label>
      <p role="status" className="small muted">
        {state.notice ||
          `${visible.length} ${visible.length === 1 ? "registro encontrado" : "registros encontrados"}`}
      </p>
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
      <div
        role="tabpanel"
        id={`${tabsId}-panel`}
        aria-labelledby={`${tabsId}-tab-${year}`}
        tabIndex={0}
      >
        {visible.length ? (
          <div className="participant-records">
            {visible.map((record) => {const currentEvent=editions.get(record.eventId||"")||record.event;return (
              <article
                key={record.id}
                className={`event-card registration-card participant-record${record.themeId ? ` theme-${record.themeId}` : ""} ${currentEvent?editionClass(currentEvent):""}`}
                style={currentEvent?editionStyle(currentEvent):undefined}
              >
                {record.themeId && (
                  <div className={`event-art ${coverStyles.publicArt}`}><JourneyCover edition={currentEvent||{id:record.eventId||record.id,themeId:record.themeId}}/></div>
                )}
                <div className="event-body">
                  <span className="status">{record.eventStatus}</span>
                  <h3>
                    {record.eventId ? (
                      <Link href={`/eventos/${record.eventId}`}>
                        {record.title}
                      </Link>
                    ) : (
                      record.title
                    )}
                  </h3>
                  {!record.themeId && <p>{record.journeyName}</p>}
                  <dl className="account-definition">
                    <div>
                      <dt>Edição</dt>
                      <dd>{record.edition || "Não informado"}</dd>
                    </div>
                    <div>
                      <dt>Data de realização</dt>
                      <dd>
                        {recordYear(record)
                          ? formatDate(record.date)
                          : "Não informado"}
                      </dd>
                    </div>
                    {record.location && (
                      <div>
                        <dt>Local</dt>
                        <dd>{record.location}</dd>
                      </div>
                    )}
                    <div>
                      <dt>Situação da inscrição</dt>
                      <dd>
                        {record.registrationStatus === "inscrito"
                          ? "Inscrito"
                          : "Registro histórico sem inscrição no portal"}
                      </dd>
                    </div>
                    <div>
                      <dt>Situação da participação</dt>
                      <dd>
                        {record.participation === "confirmada"
                          ? "Participação confirmada"
                          : record.participation === "nao_confirmada"
                            ? "Participação não confirmada"
                            : "Participação não registrada"}
                      </dd>
                    </div>
                  </dl>
                  {record.professional && (
                    <p className="small muted">
                      Vínculo na inscrição: {[record.professional.gre,record.professional.city,record.professional.school].filter(Boolean).join(" · ")||"Não informado"}
                      <br />
                      {[record.professional.academic,record.professional.representative].filter(Boolean).join(" · ")||"Não informado"}
                      {record.professional.enrollment && (
                        <>
                          <br />
                          Matrícula na inscrição:{" "}
                          {record.professional.enrollment}
                        </>
                      )}
                    </p>
                  )}
                  {record.registrationId && (
                    <p className="small">
                      Atividades:{" "}
                      {record.activities.length
                        ? record.activities.join(", ")
                        : "Sem oficinas selecionadas"}
                    </p>
                  )}
                  {record.registrationId &&
                    record.registrationStatus === "inscrito" && (
                      <div className="button-row">
                        {confirm === record.id ? (
                          <>
                            <span>Confirmar cancelamento?</span>
                            <button
                              className="button button-danger button-small"
                              disabled={!!pending}
                              onClick={() => void cancel(record)}
                            >
                              Sim, cancelar inscrição
                            </button>
                            <button
                              className="text-link"
                              disabled={!!pending}
                              onClick={() => setConfirm("")}
                            >
                              Manter inscrição
                            </button>
                          </>
                        ) : (
                          <button
                            className="text-link"
                            disabled={!!pending}
                            onClick={() => setConfirm(record.id)}
                          >
                            Cancelar inscrição
                          </button>
                        )}
                      </div>
                    )}
                </div>
              </article>
            );})}
          </div>
        ) : (
          <EmptyState
            title={`Nenhuma inscrição ${year === "sem-data" ? "sem data" : `em ${year}`}.`}
          >
            Não há inscrições ou participações para o ano e a situação
            selecionados.
          </EmptyState>
        )}
      </div>
    </section>
  );
}
