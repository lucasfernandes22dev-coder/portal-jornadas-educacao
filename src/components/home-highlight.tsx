"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { categoryOf, formationOf } from "@/data/formations";
import { eventStatus, formatDate } from "@/lib/domain";
import { monthHighlights } from "@/lib/highlights";
import { editionStyle } from "@/lib/journeys/identity";
import { JourneyCover } from "./journeys/journey-cover";
import { usePortal } from "./portal-provider";
import styles from "./home-highlight.module.css";

const unavailable = {
  "Em breve": "Inscrições em breve",
  "Inscrições encerradas": "Inscrições encerradas",
  "Vagas esgotadas": "Vagas esgotadas",
};
/** Abertura da home: evento(s) do mês vigente ou, sem nenhum, a abertura institucional. */
export function HomeHighlight({
  today,
  fallback,
}: {
  today: string;
  fallback: ReactNode;
}) {
  const { state } = usePortal();
  const [selected, setSelected] = useState("");
  const events = monthHighlights(state.events, today);
  if (!events.length) return fallback;
  const index = Math.max(
    0,
    events.findIndex((event) => event.id === selected),
  );
  const event = events[index];
  const status = eventStatus(event, state.registrations);
  const endDate = event.journey?.endDate;
  const move = (step: number) =>
    setSelected(events[(index + step + events.length) % events.length].id);
  return (
    <section
      className={`container ${styles.section}`}
      aria-label="Formação em destaque neste mês"
    >
      <div
        className={`${styles.highlight} theme-${event.themeId}`}
        style={editionStyle(event)}
        data-highlight={event.id}
      >
        <div className={styles.copy}>
          <p className="eyebrow">
            {categoryOf(event.themeId).title} · Destaque do mês
          </p>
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
            {status === "Inscrições abertas" ? (
              <Link className="button" href={`/eventos/${event.id}#inscricao`}>
                Inscrever-se
              </Link>
            ) : (
              <span className={styles.unavailable}>{unavailable[status]}</span>
            )}
            <Link
              className="button button-outline"
              href={`/eventos/${event.id}`}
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
            aria-label="Destaque anterior"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <p aria-live="polite">
            <span className="sr-only">{event.title}, destaque </span>
            {index + 1} de {events.length}
          </p>
          <button
            type="button"
            className="icon-button"
            aria-label="Próximo destaque"
            onClick={() => move(1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
