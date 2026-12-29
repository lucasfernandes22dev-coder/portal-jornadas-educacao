import { activeCount } from "./domain";
import { isListed } from "./highlights";
import type { PortalEvent, Registration } from "./types";

export type OverviewPlace = {
  /** Município do evento, ou "On-line" para os realizados em ambiente virtual. */
  name: string;
  gre: string;
  /** Locais distintos no município, na ordem das datas. */
  venues: string[];
  formations: number;
};

export type OverviewFigures = {
  registrations: number;
  formations: number;
  cities: number;
  places: OverviewPlace[];
};

/**
 * Números da Visão geral a partir dos eventos publicados no portal: inscrições ativas, formações
 * e os lugares onde acontecem, agrupados por município (os on-line, à parte).
 */
export function overviewFigures(
  events: PortalEvent[],
  registrations: Registration[],
): OverviewFigures {
  const listed = events.filter(isListed).sort((a, b) => a.date.localeCompare(b.date));
  const places = new Map<string, OverviewPlace>();
  for (const event of listed) {
    const online = event.modality === "Online";
    const name = online ? "On-line" : event.city.trim() || "Local a confirmar";
    const place = places.get(name) ?? { name, gre: online ? "" : event.gre, venues: [], formations: 0 };
    place.formations += 1;
    const venue = online ? "" : event.location.trim();
    if (venue && !place.venues.includes(venue)) place.venues.push(venue);
    places.set(name, place);
  }
  const ordered = [...places.values()].sort(
    (a, b) =>
      Number(a.name === "On-line") - Number(b.name === "On-line") ||
      b.formations - a.formations ||
      a.name.localeCompare(b.name, "pt-BR"),
  );
  return {
    registrations: listed.reduce((total, event) => total + activeCount(registrations, event.id), 0),
    formations: listed.length,
    cities: ordered.filter(({ name }) => name !== "On-line" && name !== "Local a confirmar").length,
    places: ordered,
  };
}
