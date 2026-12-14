import type {PortalEvent} from "../types";
import {publicationOf} from "./model";
import {validDate,validTime} from "./validation";
import {presentersError} from "./presenters";
export const eventTabs=["Informações gerais","Identidade Visual","Programação","Palestrantes e Equipe"] as const;
export type EventTab=0|1|2|3;
export type EventIssue={tab:EventTab;message:string};
/** Valida o rascunho completo, independentemente de qual aba está montada. */
export function eventEditorIssue(event:PortalEvent):EventIssue|null{
 const j=event.journey!;
 const general=(message:string):EventIssue=>({tab:0,message});
 if(!Number.isInteger(j.year)||j.year<0||j.year>2200||!Number.isFinite(j.hours)||j.hours<0||j.hours>10000)return general("Revise o ano e a carga horária.");
 if([event.title,j.name,event.city,event.location].some(v=>v.length>200)||[event.description,j.longDescription,j.audience,j.address,j.extra].some(v=>v.length>20000))return general("Revise os limites de tamanho dos textos.");
 if([event.date,j.endDate].some(v=>v&&!validDate(v))||[event.time,event.endTime].some(v=>v&&!validTime(v)))return general("Informe datas e horários válidos para a edição.");
 if(event.date&&j.endDate&&event.time&&event.endTime&&`${event.date}T${event.time}`>=`${j.endDate}T${event.endTime}`)return general("O término da edição deve ser posterior ao início.");
 if(publicationOf(event)==="published"){
  if(event.date&&j.year&&Number(event.date.slice(0,4))!==j.year)return general("O ano da edição deve corresponder à data inicial.");
  if(![event.title,j.name,event.description].every(v=>v.trim()))return general("Preencha nome da jornada, título e descrição resumida.");
  if(![event.date,j.endDate].every(validDate)||![event.time,event.endTime].every(validTime))return general("Complete as datas e os horários da edição publicada.");
  if(event.modality!=="Online"&&(!event.city.trim()||!event.location.trim()))return general("Informe município e local para a edição presencial ou híbrida.");
 }
 for(const [key,color]of Object.entries(j.identity.palette))if(!(key==="complementary"&&color==="")&&!/^#[0-9a-f]{6}$/i.test(color))return {tab:1,message:"Use cores no formato HEX com seis dígitos, por exemplo #533A91."};
 if(new Set(event.activities.map(a=>a.id)).size!==event.activities.length)return {tab:2,message:"As atividades precisam ter identificadores distintos."};
 if(event.program.length>20000||event.activities.some(a=>a.title.length>200||a.speaker.length>200||(a.room?.length||0)>200||(a.description?.length||0)>20000))return {tab:2,message:"Revise o tamanho dos textos da programação e atividades."};
 for(const a of event.activities)if(a.kind&&((a.date&&!validDate(a.date))||(a.time&&!validTime(a.time))||(a.endTime&&!validTime(a.endTime))||(a.time&&a.endTime&&a.time>=a.endTime)||(a.date&&event.date&&a.date<event.date)||(a.date&&j.endDate&&a.date>j.endDate)))return {tab:2,message:"Revise datas e horários das atividades dentro do período da edição."};
 const error=presentersError(j.presenters);if(error)return {tab:3,message:error};
 if(event.speakers.length>20000)return {tab:3,message:"A apresentação da equipe deve ter até 20.000 caracteres."};
 return null;
}
