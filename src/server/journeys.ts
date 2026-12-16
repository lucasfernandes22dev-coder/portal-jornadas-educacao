import { randomUUID } from "node:crypto";
import { z } from "zod";
import type { AccountView } from "@/lib/account-types";
import type { PortalEvent, ThemeId } from "@/lib/types";
import { formationIds } from "@/data/formations";
import { newDraft, publicationOf, revisionOf, settingsFor } from "@/lib/journeys/model";
import { journeyDraftSchema } from "@/lib/journeys/schema";
import { AccessError, accountView, audit, db, portalState, requirePermission, transaction } from "./store";
import type { Permission } from "@/lib/permissions";
import {associationError,publicationError} from "@/lib/journeys/validation";
import {imageLimits} from "@/lib/journeys/identity";
import {configError,registrationConfigFor} from "@/lib/journeys/registration-config";
import {presenterPhotoSlot} from "@/lib/journeys/presenters";
import {eventEditorIssue,eventTabs} from "@/lib/journeys/event-editor-validation";
export function journeyActor(actor: AccountView, permission: Permission) {
  requirePermission(actor, permission);
  return requirePermission(accountView(actor.id, actor.role), permission);
}
export function findJourney(id: string) {
  const row=db().prepare("SELECT value FROM portal,json_each(portal.data,'$.events') WHERE portal.id=1 AND json_extract(value,'$.id')=? LIMIT 1").get(id);
  if (!row) throw new AccessError("Evento não encontrado.", 404);
  const event=JSON.parse(String(row.value)) as PortalEvent;
  return { ...event, journey: settingsFor(event) };
}
export function createJourney(actor: AccountView, themeId: ThemeId,details?:{title:string;year:number}) {
  journeyActor(actor, "events:create");
  z.enum(formationIds).parse(themeId);
  const basics=details?z.object({title:z.string().trim().min(1).max(200),year:z.number().int().min(1900).max(2200)}).parse(details):null;
  return transaction(() => {
    journeyActor(actor, "events:create");
    const event = newDraft(`jornada-${randomUUID()}`, themeId);
    if(basics){event.title=basics.title;event.journey!.year=basics.year;}
    event.journey!.revision = 1;
    const state = portalState(); state.events.push(event);
    db().prepare("UPDATE portal SET data=? WHERE id=1").run(JSON.stringify(state));
    audit(actor.id, "jornada_rascunho_criado", event.id);
    return event;
  });
}
export function saveJourney(actor: AccountView, input: unknown, expectedRevision: number,scope:"all"|"event"|"registration"="all"): PortalEvent {
  journeyActor(actor, "events:update");
  let parsed = journeyDraftSchema.parse(input);
  return transaction(() => {
    journeyActor(actor, "events:update");
    const state = portalState(), old = state.events.find((event) => event.id === parsed.id);
    if (!old) throw new AccessError("Evento não encontrado.", 404);
    if (revisionOf(old) !== expectedRevision) throw new AccessError("A edição mudou em outra sessão. Recarregue antes de salvar.", 409);
    const previous=settingsFor(old);
    if(scope==="event")parsed={...parsed,capacity:old.capacity,registrationStart:old.registrationStart,registrationEnd:old.registrationEnd,closed:old.closed,journey:{...parsed.journey,registration:previous.registration,restrictions:previous.restrictions,registrationOpenTime:previous.registrationOpenTime,registrationCloseTime:previous.registrationCloseTime},activities:parsed.activities.map(a=>{const existing=old.activities.find(item=>item.id===a.id);return {...a,capacity:existing?.capacity||0,requiresRegistration:existing?existing.requiresRegistration!==false:false};})};
    if(scope==="registration")parsed={...old,activities:old.activities.map(a=>{const submitted=parsed.activities.find(item=>item.id===a.id);return submitted?{...a,capacity:submitted.capacity,requiresRegistration:submitted.requiresRegistration!==false}:a;}),capacity:parsed.capacity,registrationStart:parsed.registrationStart,registrationEnd:parsed.registrationEnd,closed:parsed.closed,journey:{...previous,registration:parsed.journey.registration,restrictions:parsed.journey.restrictions,registrationOpenTime:parsed.journey.registrationOpenTime,registrationCloseTime:parsed.journey.registrationCloseTime}};
    if(scope!=="registration"){const issue=eventEditorIssue(parsed);if(issue)throw new AccessError(`${eventTabs[issue.tab]}: ${issue.message}`);}
    if (JSON.stringify(parsed.journey.identity)!==JSON.stringify(settingsFor(old).identity)) journeyActor(actor,"events:identity");
    for(const [slot,id] of Object.entries(parsed.journey.identity.arts)) {
      const asset=db().prepare("SELECT eventId,slot FROM journey_assets WHERE id=?").get(id);
      if(!asset||asset.eventId!==old.id||asset.slot!==slot)throw new AccessError("Arte não autorizada para esta edição.",403);
    }
    if(JSON.stringify(parsed.journey.presenters.map(p=>p.photoId))!==JSON.stringify(previous.presenters.map(p=>p.photoId)))journeyActor(actor,"events:identity");
    for(const p of parsed.journey.presenters)if(p.photoId){const asset=db().prepare("SELECT eventId,slot FROM journey_assets WHERE id=?").get(p.photoId);if(!asset||asset.eventId!==old.id||asset.slot!==presenterPhotoSlot(p.id))throw new AccessError("Palestrantes e Equipe: fotografia não autorizada para este palestrante e edição.",403);}
    const changedTime=(["date","time","endTime","registrationStart","registrationEnd"] as const).some((key)=>parsed[key]!==old[key])||parsed.journey.registrationOpenTime!==settingsFor(old).registrationOpenTime||parsed.journey.registrationCloseTime!==settingsFor(old).registrationCloseTime;
    const event: PortalEvent = { ...parsed, journey: { ...parsed.journey, clock:settingsFor(old).clock==="demo"&&!changedTime?"demo":"live", publication: publicationOf(old), revision: revisionOf(old) + 1 } };
    const previousConfig=registrationConfigFor(old),nextConfig=registrationConfigFor(event);
    const invalidConfig=configError(nextConfig);if(invalidConfig)throw new AccessError(invalidConfig);
    const {version:_previous,...previousContents}=previousConfig,{version:_next,...nextContents}=nextConfig;void _previous;void _next;
    if(event.journey!.registration||old.journey?.registration)event.journey!.registration={...nextConfig,version:JSON.stringify(previousContents)===JSON.stringify(nextContents)?previousConfig.version:previousConfig.version+1};
    event.journey!.restrictions.functions=[...new Set(event.journey!.restrictions.functions.map(s=>s.trim()).filter(Boolean))];
    event.journey!.restrictions.academic=[...new Set(event.journey!.restrictions.academic.map(s=>s.trim()).filter(Boolean))];
    const error=associationError(event,state.registrations,old)||(publicationOf(old)==="published"?publicationError(event,scope!=="registration"):"");
    if(error)throw new AccessError(error);
    // Um histórico legado só recebe vínculo determinístico quando há uma única edição correspondente.
    const legacyHistory=db().prepare("SELECT id FROM participant_history WHERE eventId IS NULL AND themeId=? AND eventTitle=? AND eventDate=? LIMIT 1").get(old.themeId,old.title,old.date);
    if(legacyHistory){
      const unique=state.events.filter(e=>e.themeId===old.themeId&&e.title===old.title&&e.date===old.date).length===1;
      if(!unique&&(old.title!==event.title||old.date!==event.date||old.themeId!==event.themeId))throw new AccessError("Há históricos antigos com identificação ambígua. Preserve título, data e temática até revisar esses vínculos.",409);
      if(unique)db().prepare("UPDATE participant_history SET eventId=? WHERE eventId IS NULL AND themeId=? AND eventTitle=? AND eventDate=?").run(old.id,old.themeId,old.title,old.date);
    }
    state.events = state.events.map((item) => item.id === event.id ? event : item);
    db().prepare("UPDATE portal SET data=? WHERE id=1").run(JSON.stringify(state));
    audit(actor.id, "jornada_editada", event.id);
    return event;
  });
}
/** Conservador: inclusive cancelamentos e históricos antigos sem eventId impedem exclusão. */
export function hasJourneyRecords(event:PortalEvent){
 const registrations=portalState().registrations.filter(r=>r.eventId===event.id);
 if(registrations.length)return true;
 return !!db().prepare("SELECT id FROM participant_history WHERE eventId=? OR (themeId=? AND eventTitle=? AND eventDate=?) LIMIT 1").get(event.id,event.themeId,event.title,event.date);
}
export function journeyAction(actor:AccountView,id:string,action:"publish"|"unpublish"|"archive"|"close"|"duplicate"|"delete",expectedRevision:number){
 const permission={publish:"events:publish",unpublish:"events:publish",archive:"events:archive",close:"events:update",duplicate:"events:duplicate",delete:"events:delete"} as const;
 journeyActor(actor,permission[action]);
 return transaction(()=>{
  journeyActor(actor,permission[action]);const state=portalState(),old=state.events.find(e=>e.id===id);
  if(!old)throw new AccessError("Evento não encontrado.",404);
  if(revisionOf(old)!==expectedRevision)throw new AccessError("A edição mudou em outra sessão. Recarregue antes de continuar.",409);
  if(action==="delete"){
   if(hasJourneyRecords(old))throw new AccessError("Este evento possui inscrições ou registros históricos e não pode ser excluído. Utilize Arquivar.",409);
   state.events=state.events.filter(e=>e.id!==id);
   // Arquivos imutáveis podem ser compartilhados por duplicações. Não apagar o armazenamento.
   db().prepare("DELETE FROM journey_assets WHERE eventId=?").run(id);
   db().prepare("UPDATE portal SET data=? WHERE id=1").run(JSON.stringify(state));audit(actor.id,"jornada_excluida",id);return {id};
  }
  const event=structuredClone(old);event.journey=settingsFor(old);
  if(action==="duplicate"){
   event.id=`jornada-${randomUUID()}`;event.title=`${event.title.slice(0,175)} — nova edição`;event.closed=false;
   event.journey.publication="draft";event.journey.clock="live";event.journey.revision=1;
   event.activities=event.activities.map(a=>({...a,id:randomUUID()}));
   if(event.journey.registration)event.journey.registration={...event.journey.registration,version:1,questions:event.journey.registration.questions.map(q=>({...q,id:randomUUID(),options:q.options.map(o=>({...o,id:randomUUID()}))}))};
   function duplicateAsset(slot:string,assetId:string,newSlot=slot){
    const asset=db().prepare("SELECT * FROM journey_assets WHERE id=? AND eventId=? AND slot=?").get(assetId,id,slot);
    if(!asset)throw new AccessError("Uma das artes não está disponível para duplicação.",409);
    if(Number(db().prepare("SELECT COALESCE(sum(bytes),0) AS n FROM journey_assets").get()?.n)+Number(asset.bytes)>imageLimits.totalBytes)throw new AccessError("Limite local de armazenamento de artes atingido.",413);
    const newId=randomUUID();db().prepare("INSERT INTO journey_assets VALUES(?,?,?,?,?,?,?,?,?,?)").run(newId,event.id,newSlot,asset.storageKey,asset.mime,asset.width,asset.height,asset.bytes,actor.id,new Date().toISOString());return newId;
   }
   for(const [slot,assetId] of Object.entries(event.journey.identity.arts))event.journey.identity.arts[slot as keyof typeof event.journey.identity.arts]=duplicateAsset(slot,assetId);
   event.journey.presenters=event.journey.presenters.map(p=>{const newId=randomUUID();return {...p,id:newId,photoId:p.photoId?duplicateAsset(presenterPhotoSlot(p.id),p.photoId,presenterPhotoSlot(newId)):undefined};});
   state.events.push(event);
  }else{
   event.journey.revision=revisionOf(old)+1;
   if(action==="publish"){
    const error=publicationError(event)||associationError(event,state.registrations,old);if(error)throw new AccessError(error);
    event.journey.publication="published";
   }else if(action==="unpublish"){
    if(hasJourneyRecords(old))throw new AccessError("Esta edição possui registros associados. Utilize Arquivar para preservar seu histórico.",409);
    event.journey.publication="draft";
   }else if(action==="archive")event.journey.publication="archived";
   else event.closed=true;
   state.events=state.events.map(e=>e.id===id?event:e);
  }
  db().prepare("UPDATE portal SET data=? WHERE id=1").run(JSON.stringify(state));audit(actor.id,`jornada_${action}`,event.id,action==="duplicate"?`Origem: ${id}`:"");return {event};
 });
}
