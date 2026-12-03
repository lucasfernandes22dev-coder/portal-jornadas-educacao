import { z } from "zod";
const text = z.string().max(20000);
const activity = z.object({
  id: text,
  title: text,
  time: text,
  speaker: text,
  capacity: z.number(),
});
const event = z.object({
  id: text,
  title: text,
  themeId: z.enum(["paz", "antirracista", "sustentavel", "mulher"]),
  description: text,
  date: text,
  time: text,
  endTime: text,
  location: text,
  modality: z.enum(["Presencial", "Online"]),
  capacity: z.number(),
  registrationStart: text,
  registrationEnd: text,
  closed: z.boolean(),
  gre: text,
  city: text,
  school: text,
  program: text,
  speakers: text,
  activities: z.array(activity).max(100),
});
const registration = z.object({
  id: text.min(1),
  eventId: text.min(1),
  participantId: text.min(1),
  professionalLinkId: text.min(1),
  enrollment: text.optional(),
  activityIds: z.array(text).max(100),
  status: z.literal("inscrito"),
  gre: text.min(1),
  city: text.min(1),
  school: text.min(1),
  academic: text.min(1),
  representative: text.min(1),
  nationality: text,
  gender: text,
});
export const portalActionSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("register"), registration }),
  z.object({ type: z.literal("cancel"), id: text }),
  z.object({ type: z.literal("save-event"), event }),
  z.object({ type: z.literal("reset") }),
]);
