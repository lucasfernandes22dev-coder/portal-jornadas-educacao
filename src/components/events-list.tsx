"use client";
import { categories, formationOf } from "@/data/formations";
import { isListed } from "@/lib/highlights";
import { EventCard } from "./event-card";
import { usePortal } from "./portal-provider";
import { Breadcrumb, EmptyState, PageHeading } from "./ui";
export function EventsList() {
  const { state } = usePortal();
  const events = state.events
    .filter(isListed)
    .sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="container page-content">
      <Breadcrumb current="Eventos" />
      <PageHeading
        eyebrow="AGENDA FORMATIVA"
        title="Encontre sua próxima formação."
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
        categories.map((category) => {
          const items = events.filter(
            (event) => formationOf(event.themeId).categoryId === category.id,
          );
          return (
            <section
              key={category.id}
              id={category.id}
              className="event-category"
              aria-labelledby={`categoria-${category.id}`}
            >
              <h2 id={`categoria-${category.id}`}>{category.title}</h2>
              {items.length ? (
                <div className="event-grid">
                  {items.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <p className="muted">
                  Nenhum evento publicado nesta categoria no momento.
                </p>
              )}
            </section>
          );
        })
      ) : (
        <EmptyState title="Nenhum encontro por aqui.">
          Ainda não há eventos cadastrados na agenda.
        </EmptyState>
      )}
    </div>
  );
}
