"use client";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { themes } from "@/data/demo";
import { eventStatus, formatDate } from "@/lib/domain";
import type { PortalEvent } from "@/lib/types";
import { ThemeSeal } from "./theme-seal";
import { JourneyPattern } from "./journey-pattern";
import { usePortal } from "./portal-provider";
export function EventCard({ event }: { event: PortalEvent }) {
  const { state } = usePortal();
  const theme = themes.find((t) => t.id === event.themeId)!;
  return (
    <article className={`event-card theme-${event.themeId}`}>
      <div className="event-art">
        <JourneyPattern theme={event.themeId} />
        <ThemeSeal theme={event.themeId} size={116} />
        <span className="art-caption">
          JORNADA FORMATIVA
          <br />
          <strong>{theme.short}</strong>
        </span>
      </div>
      <div className="event-body">
        <div className="flex-between">
          <span className="small muted">{event.modality}</span>
          <span className="status">
            {eventStatus(event, state.registrations)}
          </span>
        </div>
        <h3>
          <Link href={`/eventos/${event.id}`}>{event.title}</Link>
        </h3>
        <p className="event-meta">
          <CalendarDays size={17} />
          {formatDate(event.date)} · {event.time}
        </p>
        <p className="event-meta">
          <MapPin size={17} />
          {event.location}
        </p>
        <Link className="text-link" href={`/eventos/${event.id}`}>
          Conhecer o evento
        </Link>
      </div>
    </article>
  );
}
