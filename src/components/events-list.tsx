"use client";
import { unlistedDemoEventIds } from "@/data/demo";
import { EventCard } from "./event-card";
import { usePortal } from "./portal-provider";
import { Breadcrumb, EmptyState, PageHeading } from "./ui";
import { publicationOf } from "@/lib/journeys/model";
export function EventsList() {
  const { state } = usePortal();
  const events = state.events
    .filter((event) => publicationOf(event) === "published" && !unlistedDemoEventIds.has(event.id))
    .sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="container page-content">
      <Breadcrumb current="Eventos" />
      <PageHeading
        eyebrow="AGENDA FORMATIVA"
        title="Encontre sua próxima jornada."
      >
        <p>
          Conheça os encontros cadastrados. Agenda fictícia, com data de
          referência em 01/12/2026.
        </p>
      </PageHeading>
      <p role="status" className="muted results-count">
        {events.length}{" "}
        {events.length === 1 ? "evento encontrado" : "eventos encontrados"}
      </p>
      {events.length ? (
        <div className="event-grid">
          {events.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      ) : (
        <EmptyState title="Nenhum encontro por aqui.">
          Ainda não há eventos cadastrados na agenda.
        </EmptyState>
      )}
    </div>
  );
}
