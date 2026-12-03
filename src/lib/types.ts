export type ThemeId = "paz" | "antirracista" | "sustentavel" | "mulher";
export type Activity = {
  id: string;
  title: string;
  time: string;
  speaker: string;
  capacity: number;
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
  modality: "Presencial" | "Online";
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
};
export type Registration = {
  professionalLinkId?: string;
  enrollment?: string;
  id: string;
  eventId: string;
  participantId: string;
  activityIds: string[];
  status: "inscrito" | "cancelado";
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
