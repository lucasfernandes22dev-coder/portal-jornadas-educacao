import { formationOf, themes } from "@/data/formations";
import type { PortalEvent, ThemeId } from "../types";
import type { JourneySettings, Palette } from "./types";

export const originalPalettes = Object.fromEntries(
  themes.map((theme) => [theme.id, theme.palette]),
) as Record<ThemeId, Palette>;
export const publicationOf = (event: PortalEvent) => event.journey?.publication || "published";
export const revisionOf = (event: PortalEvent) => event.journey?.revision || 0;
export function settingsFor(event: PortalEvent): JourneySettings {
  if (event.journey) return structuredClone(event.journey);
  return {
    publication: "published", revision: 0, clock: "demo", name: formationOf(event.themeId).title,
    year: Number(event.date.slice(0, 4)) || new Date().getFullYear(), endDate: event.date,
    hours: 0, longDescription: "", audience: "", address: "", extra: "",
    registrationOpenTime: "00:00", registrationCloseTime: "23:59",
    restrictions: { gre: "", city: "", school: "", functions: [], academic: [] }, presenters: [],
    identity: { palette: structuredClone(originalPalettes[event.themeId]), arts: {} },
  };
}
export function newDraft(id: string, themeId: ThemeId): PortalEvent {
  const event: PortalEvent = {
    id, themeId, title: "", description: "", date: "", time: "", endTime: "", location: "",
    modality: "Presencial", capacity: 0, registrationStart: "", registrationEnd: "", closed: false,
    gre: "", city: "", school: "", program: "", speakers: "", activities: [],
  };
  event.journey = { ...settingsFor(event), publication: "draft", clock: "live" };
  return event;
}
