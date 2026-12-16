import type {PortalEvent,Registration} from "../types";
import {settingsFor} from "./model";
import {configError,registrationConfigFor} from "./registration-config";
import {presentersError} from "./presenters";
export const validDate=(v:string)=>/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(`${v}T12:00:00Z`))&&new Date(`${v}T12:00:00Z`).toISOString().slice(0,10)===v;
export const validTime=(v:string)=>/^([01]\d|2[0-3]):[0-5]\d$/.test(v);
export function associationError(event:PortalEvent,registrations:Registration[],old?:PortalEvent){
 const all=registrations.filter(r=>r.eventId===event.id),active=all.filter(r=>r.status==="inscrito");
 if(event.capacity<active.length)return "A capacidade não pode ser menor que a quantidade de inscritos ativos.";
 if(new Set(event.activities.map(a=>a.id)).size!==event.activities.length)return "As atividades precisam ter identificadores distintos.";
 for(const activity of old?.activities||[]){
  const next=event.activities.find(a=>a.id===activity.id),used=active.filter(r=>r.activityIds.includes(activity.id)).length;
  if(!next&&all.some(r=>r.activityIds.includes(activity.id)))return "Uma atividade com inscrições registradas não pode ser removida. Preserve o histórico.";
  if(next&&(next.capacity<used||(activity.requiresRegistration!==false&&next.requiresRegistration===false&&used)))return "Uma atividade com inscritos ativos precisa preservar sua inscrição específica e capacidade.";
 }
 return "";
}
export function publicationError(event:PortalEvent,validatePresenters=true){
 const registrationError=configError(registrationConfigFor(event),true);if(registrationError)return registrationError;
 const j=settingsFor(event);
 if(![j.name,event.title,event.description].every(s=>s.trim()))return "Preencha nome da formação, título e descrição resumida antes de publicar.";
 if(![event.date,j.endDate,event.registrationStart,event.registrationEnd].every(validDate))return "Informe datas válidas para a edição e para as inscrições.";
 if(![event.time,event.endTime,j.registrationOpenTime,j.registrationCloseTime].every(validTime))return "Informe horários válidos para a edição e para as inscrições.";
 if(j.year!==Number(event.date.slice(0,4)))return "O ano da edição deve corresponder à data inicial.";
 const start=`${event.date}T${event.time}`,end=`${j.endDate}T${event.endTime}`,open=`${event.registrationStart}T${j.registrationOpenTime}`,close=`${event.registrationEnd}T${j.registrationCloseTime}`;
 if(start>=end||open>=close||close>end)return "Revise a ordem de início e fim da edição e das inscrições. As inscrições devem encerrar até o fim da edição.";
 if(event.modality!=="Online"&&(!event.location.trim()||!event.city.trim()))return "Informe município e local para uma edição presencial ou híbrida.";
 if(event.capacity<1)return "Configure pelo menos uma vaga antes de publicar.";
 for(const a of event.activities){
  if(!a.title.trim())return "Informe o título de cada atividade.";
  if(a.kind&&(!validDate(a.date||"")||!validTime(a.time)||!validTime(a.endTime||"")||a.time>=a.endTime!||a.date!<event.date||a.date!>j.endDate))return "Revise datas e horários das atividades dentro do período da edição.";
  if(a.requiresRegistration!==false&&a.capacity<1)return "Atividades com inscrição específica precisam ter vagas.";
 }
 const presenterError=validatePresenters?presentersError(j.presenters):"";if(presenterError)return `Palestrantes e Equipe: ${presenterError}`;
 return "";
}
