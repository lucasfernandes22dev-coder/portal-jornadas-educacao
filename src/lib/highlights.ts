import { DEMO_TODAY, unlistedDemoEventIds } from "../data/demo";
import { publicationOf } from "./journeys/model";
import type { PortalEvent } from "./types";

/** Data civil no fuso institucional (AAAA-MM-DD). */
export const portalToday = (reference = new Date()) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Fortaleza" }).format(
    reference,
  );

export const isListed = (event: PortalEvent) =>
  publicationOf(event) === "published" && !unlistedDemoEventIds.has(event.id);

/**
 * Eventos publicados que acontecem no mês de `today`, inclusive os que atravessam meses.
 * Os próximos vêm primeiro, por data; os já encerrados ficam ao final.
 */
export function monthHighlights(events: PortalEvent[], today: string) {
  const month = today.slice(0, 7);
  const end = (event: PortalEvent) => event.journey?.endDate || event.date;
  // Exemplos legados seguem a data de referência fixa, como em eventStatus.
  const ended = (event: PortalEvent) =>
    end(event) < (event.journey?.clock === "live" ? today : DEMO_TODAY);
  return events
    .filter(
      (event) =>
        isListed(event) &&
        !!event.date &&
        event.date.slice(0, 7) <= month &&
        end(event).slice(0, 7) >= month,
    )
    .sort(
      (a, b) =>
        Number(ended(a)) - Number(ended(b)) ||
        a.date.localeCompare(b.date) ||
        a.title.localeCompare(b.title, "pt-BR"),
    );
}
