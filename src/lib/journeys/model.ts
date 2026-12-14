import { themes } from "@/data/demo";
import type { PortalEvent, ThemeId } from "../types";
import type { JourneySettings, Palette } from "./types";

export const originalPalettes: Record<ThemeId, Palette> = {
  paz: { primary: "#533A91", secondary: "#7974B5", accent: "#A995C7", complementary: "", background: "#F0EDF6" },
  antirracista: { primary: "#EE8662", secondary: "#D97255", accent: "#E7B95F", complementary: "#FBE3B1", background: "#FFF1EB" },
  sustentavel: { primary: "#49D6C4", secondary: "#48B95D", accent: "#B4EC38", complementary: "#F4DC3B", background: "#EAFAF7" },
  mulher: { primary: "#EE8AE5", secondary: "#E31A98", accent: "#A45BE6", complementary: "", background: "#FCEEFA" },
};
export const publicationOf = (event: PortalEvent) => event.journey?.publication || "published";
export const revisionOf = (event: PortalEvent) => event.journey?.revision || 0;
export function settingsFor(event: PortalEvent): JourneySettings {
  if (event.journey) return structuredClone(event.journey);
  return {
    publication: "published", revision: 0, clock: "demo", name: themes.find((theme) => theme.id === event.themeId)!.title,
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
