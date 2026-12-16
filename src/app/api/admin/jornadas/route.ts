import { z } from "zod";
import { formationIds } from "@/data/formations";
import { currentAccount, apiError, jsonBody, noStore } from "@/server/auth";
import { AccessError, portalState, requirePermission } from "@/server/store";
import { createJourney, findJourney, saveJourney,journeyAction } from "@/server/journeys";
import {journeySummaries} from "@/server/journey-summaries";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    const actor=requirePermission(await currentAccount(), "events:read");
    if(new URL(request.url).searchParams.get("summary")==="1"){const selected=new URL(request.url).searchParams.get("id");return Response.json({journeys:journeySummaries(actor,selected?z.string().min(1).max(100).parse(selected):undefined)},{headers:noStore});}
    const id = new URL(request.url).searchParams.get("id");
    return Response.json(id ? {event:findJourney(z.string().max(100).parse(id))} : {events:portalState().events}, {headers:noStore});
  } catch(error) { return apiError(error); }
}
export async function POST(request: Request) {
  try {
    const body = await jsonBody(request);
    const actor = requirePermission(await currentAccount(), "events:read");
    if (body.action === "create") {
      const themeId = z.enum(formationIds).parse(body.themeId);
      const basics=body.title!==undefined||body.year!==undefined?{title:z.string().trim().min(1).max(200).parse(body.title),year:z.number().int().min(1900).max(2200).parse(body.year)}:undefined;
      const event=createJourney(actor,themeId,basics);
      return Response.json({event,summary:journeySummaries(actor,event.id)[0]}, {headers:noStore});
    }
    if (body.action === "save") {const event=saveJourney(actor,body.event,z.number().int().min(0).parse(body.expectedRevision),z.enum(["all","event","registration"]).default("all").parse(body.scope));return Response.json({event,summary:journeySummaries(actor,event.id)[0]},{headers:noStore});}
    if(["publish","unpublish","archive","close","duplicate","delete"].includes(body.action)){const result=journeyAction(actor,z.string().min(1).max(100).parse(body.id),body.action,z.number().int().min(0).parse(body.expectedRevision));return Response.json({...result,summary:result.event?journeySummaries(actor,result.event.id)[0]:undefined},{headers:noStore});}
    throw new AccessError("Operação não encontrada.",404);
  } catch(error) { return apiError(error); }
}
