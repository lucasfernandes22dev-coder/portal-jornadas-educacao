import { unlistedDemoEventIds } from "../data/demo";
import { eventStatus } from "./domain";
import { publicationOf } from "./journeys/model";
import type { PortalEvent, Registration } from "./types";

export const isListed = (event: PortalEvent) =>
  publicationOf(event) === "published" && !unlistedDemoEventIds.has(event.id);

/**
 * Eventos publicados com inscrições abertas e vagas disponíveis. A data de realização não
 * participa da escolha: vem primeiro quem encerra as inscrições antes.
 */
export const openEvents = (
  events: PortalEvent[],
  registrations: Registration[],
  reference = new Date(),
) =>
  events
    .filter(
      (event) =>
        isListed(event) &&
        eventStatus(event, registrations, reference) === "Inscrições abertas",
    )
    .sort(
      (a, b) =>
        a.registrationEnd.localeCompare(b.registrationEnd) ||
        a.title.localeCompare(b.title, "pt-BR"),
    );
