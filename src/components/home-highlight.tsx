"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { categoryOf, formationHref, formationOf } from "@/data/formations";
import { formatDate } from "@/lib/domain";
import { openEvents } from "@/lib/highlights";
import { editionStyle } from "@/lib/journeys/identity";
import { registrationHref } from "@/lib/return-path";
import { JourneyCover } from "./journeys/journey-cover";
import { usePortal } from "./portal-provider";
import styles from "./home-highlight.module.css";

/** Abertura da home: eventos com inscrições abertas ou, sem nenhum, a abertura institucional. */
export function HomeHighlight({ fallback }: { fallback: ReactNode }) {
  const { state, account } = usePortal();
  const [selected, setSelected] = useState("");
  const events = openEvents(state.events, state.registrations);
  if (!events.length) return fallback;
  const index = Math.max(
    0,
    events.findIndex((event) => event.id === selected),
  );
  const event = events[index];
  const endDate = event.journey?.endDate;
  const move = (step: number) =>
    setSelected(events[(index + step + events.length) % events.length].id);
  return (
    <section
      className={`container ${styles.section}`}
      aria-label="Formações com inscrições abertas"
    >
      <div
        className={`${styles.highlight} theme-${event.themeId}`}
        style={editionStyle(event)}
        key={event.id}
        data-highlight={event.id}
      >
        <div className={styles.copy}>
          <p className="eyebrow">{categoryOf(event.themeId).title}</p>
          <h1>{event.title}</h1>
          <p className={styles.formation}>{formationOf(event.themeId).title}</p>
          <p className={styles.fact}>
            <CalendarDays size={18} aria-hidden="true" />
            <span>
              {formatDate(event.date)}
              {endDate && endDate !== event.date && ` a ${formatDate(endDate)}`}{" "}
              · {event.time}
            </span>
          </p>
          <p className={styles.fact}>
            <MapPin size={18} aria-hidden="true" />
            <span>{event.location || event.modality}</span>
          </p>
          <div className="button-row">
            <Link className="button" href={registrationHref(event.id, account)}>
              Inscrever-se
            </Link>
            <Link
              className="button button-outline"
              href={formationHref(event.themeId) ?? `/eventos/${event.id}`}
            >
              Conhecer o evento
            </Link>
          </div>
        </div>
        <div className={styles.art}>
          <JourneyCover
            edition={event}
            eager
            sizes="(max-width:800px) calc(100vw - 36px), 600px"
          />
        </div>
      </div>
      {events.length > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            className="icon-button"
            aria-label="Evento anterior"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <p aria-live="polite">
            <span className="sr-only">{event.title}, evento </span>
            {index + 1} de {events.length}
          </p>
          <button
            type="button"
            className="icon-button"
            aria-label="Próximo evento"
            onClick={() => move(1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
