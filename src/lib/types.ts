import type { JourneySettings } from "./journeys/types";
import type { FormationId } from "../data/formations";
/** Identificador da formação permanente à qual o evento pertence. */
export type ThemeId = FormationId;
export type Activity = {
  id: string;
  title: string;
  time: string;
  speaker: string;
  capacity: number;
  kind?: "palestra" | "oficina" | "mesa" | "intervalo" | "abertura" | "encerramento" | "outra";
  description?: string;
  date?: string;
  endTime?: string;
  room?: string;
  requiresRegistration?: boolean;
};
export type PortalEvent = {
  id: string;
  themeId: ThemeId;
  title: string;
  description: string;
  date: string;
  time: string;
  endTime: string;
  location: string;
  modality: "Presencial" | "Online" | "Híbrida";
  capacity: number;
  registrationStart: string;
  registrationEnd: string;
  closed: boolean;
  gre: string;
  city: string;
  school: string;
  program: string;
  speakers: string;
  activities: Activity[];
  journey?: JourneySettings;
};
export type Registration = {
  answerValues?:Record<string,import("./journeys/registration-config").AnswerValue>;
  answers?:import("./journeys/registration-config").AnswerSnapshot[];
  formVersion?:number;
  formSnapshot?:Pick<import("./journeys/registration-config").RegistrationConfig,"version"|"fields"|"instructions"|"rules"|"confirmation">;
  function?: string;
  inep?: string;
  professionalLinkId?: string;
  enrollment?: string;
  id: string;
  eventId: string;
  participantId: string;
  activityIds: string[];
  status: "inscrito" | "cancelado";
  /** Somente na projeção pública de ocupação: quantas inscrições ativas a linha agrega. */
  count?: number;
  gre: string;
  city: string;
  school: string;
  academic: string;
  representative: string;
  nationality: string;
  gender: string;
};
export type PortalState = {
  events: PortalEvent[];
  registrations: Registration[];
  notice: string;
};
export type PortalAction =
  | { type: "register"; registration: Registration }
  | { type: "cancel"; id: string }
  | { type: "save-event"; event: PortalEvent }
  | { type: "reset" };
