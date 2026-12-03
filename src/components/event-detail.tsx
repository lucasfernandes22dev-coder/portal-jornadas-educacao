"use client";
import Link from "next/link";
import { CalendarDays, Clock3, MapPin, UsersRound } from "lucide-react";
import { themes } from "@/data/demo";
import { eventStatus, formatDate, seats } from "@/lib/domain";
import { usePortal } from "./portal-provider";
import { ThemeSeal } from "./theme-seal";
import { JourneyPattern } from "./journey-pattern";
import { Breadcrumb, EmptyState } from "./ui";
export function EventDetail({ id }: { id: string }) {
  const { state } = usePortal();
  const event = state.events.find((e) => e.id === id);
  if (!event)
    return (
      <div className="container page-content">
        <EmptyState title="Evento não encontrado">
          O endereço pode estar incorreto ou o evento foi retirado da base local.{" "}
          <Link href="/eventos">Voltar à agenda.</Link>
        </EmptyState>
      </div>
    );
  const theme = themes.find((t) => t.id === event.themeId)!;
  const status = eventStatus(event, state.registrations);
  return (
    <div className="container page-content">
      <Breadcrumb current="Detalhe do evento" />
      <div className={`detail-banner theme-${event.themeId}`}>
        <JourneyPattern theme={event.themeId} />
        <div className="detail-copy">
          <div className="eyebrow">EVENTO DEMONSTRATIVO · {theme.short}</div>
          <h1>{event.title}</h1>
          <p>
            {event.modality} · {formatDate(event.date)}
          </p>
        </div>
        <ThemeSeal theme={event.themeId} size={154} />
      </div>
      <div className="detail-grid">
        <div>
          <section className="content-section">
            <h2>Sobre este encontro</h2>
            <p className="lead muted">{event.description}</p>
            <p className="small muted">
              Local, equipe, vagas e vínculos são exemplos fictícios. Nenhuma
              inscrição tem validade institucional.
            </p>
          </section>
          <section className="content-section">
            <h2>Programação</h2>
            <div className="program">
              {event.program
                .split("\n")
                .filter(Boolean)
                .map((line, i) => (
                  <div key={i}>
                    <span className="program-dot" />
                    {line}
                  </div>
                ))}
            </div>
          </section>
          <section className="content-section">
            <h2>Equipe formadora</h2>
            <p className="muted">{event.speakers}</p>
          </section>
          <section className="content-section">
            <h2>Atividades internas</h2>
            {event.activities.length ? (
              <>
                <p className="muted">
                  Oficinas opcionais. Selecione as atividades desejadas durante
                  a inscrição.
                </p>
                {event.activities.map((a) => (
                  <article className="activity-card" key={a.id}>
                    <span className="eyebrow">{a.time}</span>
                    <h3>{a.title}</h3>
                    <p>
                      {a.speaker} ·{" "}
                      {Math.max(
                        0,
                        a.capacity -
                          state.registrations.filter(
                            (r) =>
                              r.eventId === event.id &&
                              r.status === "inscrito" &&
                              r.activityIds.includes(a.id),
                          ).length,
                      )}{" "}
                      vagas demonstrativas disponíveis
                    </p>
                  </article>
                ))}
              </>
            ) : (
              <p className="notice">
                Este é um encontro independente, sem oficinas para selecionar. A
                inscrição é feita diretamente no evento.
              </p>
            )}
          </section>
        </div>
        <aside className="booking-card">
          <span className="status">{status}</span>
          <h2>Participe desta jornada</h2>
          <dl className="event-facts">
            <div>
              <dt>
                <CalendarDays aria-hidden="true" />
                Data
              </dt>
              <dd>{formatDate(event.date)}</dd>
            </div>
            <div>
              <dt>
                <Clock3 aria-hidden="true" />
                Horário
              </dt>
              <dd>
                {event.time} às {event.endTime} · Brasília
              </dd>
            </div>
            <div>
              <dt>
                <MapPin aria-hidden="true" />
                Local
              </dt>
              <dd>{event.location}</dd>
            </div>
            <div>
              <dt>
                <UsersRound aria-hidden="true" />
                Vagas de exemplo
              </dt>
              <dd>
                {seats(event, state.registrations)} disponíveis de{" "}
                {event.capacity}
              </dd>
            </div>
          </dl>
          <p className="small muted">
            Inscrições de {formatDate(event.registrationStart)} a{" "}
            {formatDate(event.registrationEnd)}. Referência da simulação:
            01/12/2026.
          </p>
          {status === "Inscrições abertas" ? (
            <Link
              href={`/eventos/${event.id}/inscricao`}
              className="button full-width"
            >
              Simular inscrição
            </Link>
          ) : (
            <p className="notice">{status}. Escolha outro evento na agenda.</p>
          )}
          <p className="small muted">
            Sem reserva temporária de vaga nesta etapa. A regra de reserva ainda
            depende de definição institucional.
          </p>
          <Link href="/eventos" className="text-link">
            Voltar aos eventos
          </Link>
        </aside>
      </div>
    </div>
  );
}
