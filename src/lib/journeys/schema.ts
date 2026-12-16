import { z } from "zod";
import {formationIds} from "@/data/formations";
import {registrationConfigSchema} from "./registration-schema";
const short = z.string().max(200);
const long = z.string().max(20000);
const color = z.string().regex(/^#[0-9a-f]{6}$/i);
export const journeyDraftSchema = z.object({
  id: short.min(1), themeId: z.enum(formationIds),
  title: short, description: long, date: short, time: short, endTime: short, location: short,
  modality: z.enum(["Presencial", "Online", "Híbrida"]), capacity: z.number().int().min(0).max(10000),
  registrationStart: short, registrationEnd: short, closed: z.boolean(), gre: short, city: short, school: short,
  program: long, speakers: long,
  activities: z.array(z.object({ id: short.min(1), title: short, time: short, speaker: short, capacity: z.number().int().min(0).max(10000), kind: z.enum(["palestra","oficina","mesa","intervalo","abertura","encerramento","outra"]).optional(), description: long.optional(), date: short.optional(), endTime: short.optional(), room: short.optional(), requiresRegistration: z.boolean().optional() })).max(100),
  journey: z.object({
    registration:registrationConfigSchema.optional(),
    publication: z.enum(["draft","published","archived"]), revision: z.number().int().min(0), clock: z.enum(["demo","live"]), name: short,
    year: z.number().int().min(0).max(2200), endDate: short, hours: z.number().min(0).max(10000),
    longDescription: long, audience: long, address: long, extra: long,
    registrationOpenTime: short, registrationCloseTime: short,
    restrictions: z.object({gre:short,city:short,school:short,functions:z.array(short).max(50),academic:z.array(short).max(50)}),
    presenters: z.array(z.object({id:short.min(1),name:short,biography:long,role:short.optional(),institution:short.optional(),photoId:short.min(1).optional(),photoPosition:z.object({x:z.number().min(0).max(100),y:z.number().min(0).max(100)}).optional()})).max(50),
    identity: z.object({palette:z.object({primary:color,secondary:color,accent:color,complementary:z.union([color,z.literal("")]),background:color}),arts:z.object({banner:short.optional(),cover:short.optional(),seal:short.optional(),poster:short.optional(),background:short.optional(),icon:short.optional()})}),
  }),
});
