import type {AccountView} from "@/lib/account-types";
import type {JourneySummary} from "@/lib/journeys/summary";
import {formationOf} from "@/data/formations";
import {eventStatus} from "@/lib/domain";
import {originalPalettes,publicationOf,revisionOf} from "@/lib/journeys/model";
import {can} from "@/lib/permissions";
import {db,portalState,requirePermission} from "./store";
type History={eventId:string|null;themeId:string;eventTitle:string;eventDate:string};
export function journeySummaries(actor:AccountView,onlyId?:string):JourneySummary[]{
 requirePermission(actor,"events:read");
 const state=portalState(),active=new Map<string,number>(),associated=new Set<string>();
 for(const row of state.registrations){associated.add(row.eventId);if(row.status==="inscrito")active.set(row.eventId,(active.get(row.eventId)||0)+1);}
 const history=db().prepare("SELECT DISTINCT eventId,themeId,eventTitle,eventDate FROM participant_history").all() as History[];
 const legacyKeys=new Set(history.filter(h=>!h.eventId).map(h=>JSON.stringify([h.themeId,h.eventTitle,h.eventDate])));
 for(const row of history)if(row.eventId)associated.add(row.eventId);
 return state.events.filter(e=>!onlyId||e.id===onlyId).map(event=>{
  const used=active.get(event.id)||0,baseStatus=eventStatus(event,[]),hasRecords=associated.has(event.id)||legacyKeys.has(JSON.stringify([event.themeId,event.title,event.date]));
  return {id:event.id,title:event.title,name:event.journey?.name||formationOf(event.themeId).title,themeId:event.themeId,year:event.journey?.year||Number(event.date.slice(0,4))||0,publication:publicationOf(event),registrationStatus:baseStatus==="Inscrições abertas"&&used>=event.capacity?"Vagas esgotadas":baseStatus,activeRegistrations:used,capacity:event.capacity,revision:revisionOf(event),coverId:event.journey?.identity.arts.cover,palette:event.journey?.identity.palette||originalPalettes[event.themeId],canDelete:can(actor.role,"events:delete")&&!hasRecords,canUnpublish:!hasRecords};
 });
}
