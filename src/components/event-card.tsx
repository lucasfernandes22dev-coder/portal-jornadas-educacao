"use client";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { eventStatus, formatDate } from "@/lib/domain";
import type { PortalEvent } from "@/lib/types";
import {editionClass} from "./journeys/edition-art";
import {editionStyle} from "@/lib/journeys/identity";
import {JourneyCover} from "./journeys/journey-cover";
import coverStyles from "./journeys/cover.module.css";
import { usePortal } from "./portal-provider";
export function EventCard({ event }: { event: PortalEvent }) {
  const { state } = usePortal();
  return (
    <article className={`event-card theme-${event.themeId} ${editionClass(event)}`} style={editionStyle(event)}>
      <div className={`event-art ${coverStyles.publicArt}`}><JourneyCover edition={event}/></div>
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
          {event.location || event.modality}
        </p>
        <Link className="text-link" href={`/eventos/${event.id}`}>
          Conhecer o evento
        </Link>
      </div>
    </article>
  );
}
