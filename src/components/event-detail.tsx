"use client";
import Link from "next/link";
import { categoryOf, formationOf } from "@/data/formations";
import { activeCount, eventStatus, formatDate } from "@/lib/domain";
import { usePortal } from "./portal-provider";
import {EditionSeal,EditionImage,EditionBackground,editionClass} from "./journeys/edition-art";
import {artUrl,editionStyle} from "@/lib/journeys/identity";
import type {PortalEvent,Registration} from "@/lib/types";
import { Breadcrumb, EmptyState } from "./ui";
import {PresentersSection} from "./journeys/presenter-card";
import {EventOverview,RegistrationCallToAction} from "./journeys/event-overview";
import overviewStyles from "./journeys/event-overview.module.css";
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
  return <EventDetailView event={event} registrations={state.registrations}/>;
}
export function EventDetailView({event,registrations,preview=false}:{event:PortalEvent;registrations:Registration[];preview?:boolean}){
  const formation = formationOf(event.themeId);
  const status = eventStatus(event, registrations);
  return (
    <div className={`container page-content ${editionClass(event)}`} style={editionStyle(event)}>
      <Breadcrumb current="Detalhe do evento" />
      <div id="inscricao" className={`detail-banner theme-${event.themeId}`} style={editionStyle(event)}>
        {artUrl(event,"banner")?<EditionImage event={event} slot="banner" alt={`Arte de ${event.title}`}/>:<EditionBackground event={event}/>}
        <div className="detail-copy">
          <div className="eyebrow">{categoryOf(event.themeId).title} · {formation.short}</div>
          <h1>{event.title}</h1>
          <p>
            {event.modality} · {formatDate(event.date)}
          </p>
          <RegistrationCallToAction event={event} status={status} preview={preview}/>
        </div>
        <EditionSeal event={event} size={154} />
      </div>
      <EventOverview event={event} registrations={registrations}/>
      <PresentersSection event={event}/>
      <div className={overviewStyles.content}>
        <div>
          <section className="content-section">
            <h2>Sobre este encontro</h2>
            <p className="lead muted">{event.description}</p>
            {event.journey?.longDescription&&<p style={{whiteSpace:"pre-line"}}>{event.journey.longDescription}</p>}
            {event.journey?.audience&&<p><strong>Público-alvo:</strong> {event.journey.audience}</p>}
            {!!event.journey?.hours&&<p><strong>Carga horária:</strong> {event.journey.hours} horas</p>}
            {event.journey?.address&&<p><strong>Endereço:</strong> {event.journey.address}</p>}
            {event.journey?.extra&&<p style={{whiteSpace:"pre-line"}}>{event.journey.extra}</p>}
            {artUrl(event,"poster")&&<div style={{maxWidth:450}}><EditionImage event={event} slot="poster" alt={`Divulgação de ${event.title}`}/></div>}
            <p className="small muted">
              Local, equipe, vagas e vínculos são exemplos fictícios. Nenhuma
              inscrição tem validade institucional.
            </p>
          </section>
          {event.program.trim()&&<section className="content-section">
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
          </section>}
          {event.speakers.trim()&&<section className="content-section">
            <h2>Equipe formadora</h2>
            <p className="muted">{event.speakers}</p>
          </section>}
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
                    {a.description&&<p>{a.description}</p>}{a.date&&<p>{formatDate(a.date)} {a.endTime&&`até ${a.endTime}`}</p>}{a.room&&<p>{a.room}</p>}
                    <p>
                      {a.speaker} ·{" "}
                      {a.requiresRegistration===false?"Atividade da programação, sem inscrição específica":<>
                      {Math.max(
                        0,
                        a.capacity - activeCount(registrations, event.id, a.id),
                      )}{" "}
                      vagas demonstrativas disponíveis</>}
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
        <Link href="/eventos" className="text-link">Voltar aos eventos</Link>

      </div>
    </div>
  );
}
