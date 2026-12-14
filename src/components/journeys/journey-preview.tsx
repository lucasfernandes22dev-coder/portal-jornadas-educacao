"use client";
import {useState} from "react";
import type {PortalEvent} from "@/lib/types";
import type {AccountView} from "@/lib/account-types";
import {EventCard} from "../event-card";
import {EventDetailView} from "../event-detail";
import {RegistrationForm} from "../registration-form";
import styles from "./journeys.module.css";
const example:AccountView={id:"previa",personId:"previa",role:"participante",status:"ativo",mustChange:false,confirmed:false,lastAccess:null,createdAt:"",updatedAt:"",lastReset:null,name:"Participante da Prévia",cpf:"00000000000",email:"previa@example.com",phone:"",academic:"",nationality:"",gender:"",links:[{id:"vinculo-previa",personId:"previa",enrollment:"",gre:"",city:"",school:"",representative:"",inep:"00000001"}]};
export function PreviewContent({event,view}:{event:PortalEvent;view:string}){
 event={...event,journey:event.journey?{...event.journey,publication:"published"}:undefined};
 return <>{view==="card"?<div className="container page-content" style={{maxWidth:450}}><EventCard event={event}/></div>:view==="registration"?<RegistrationForm account={example} eventId={event.id} eventOverride={event} preview/>:<EventDetailView event={event} registrations={[]} preview/>}</>;
}
export function JourneyPreview({event}:{event:PortalEvent}){
 const [view,setView]=useState("detail"),[mobile,setMobile]=useState(false);
 return <><p>Prévia da última versão salva. Rascunhos são visíveis somente à equipe autorizada. Nenhuma inscrição é criada aqui.</p><div className="button-row"><label>Interface<select value={view} onChange={e=>setView(e.target.value)}><option value="card">Cartão público</option><option value="detail">Página e programação</option><option value="registration">Página de inscrição</option></select></label><label>Dispositivo<select value={mobile?"mobile":"desktop"} onChange={e=>setMobile(e.target.value==="mobile")}><option value="desktop">Desktop · 1100 px</option><option value="mobile">Mobile · 390 px</option></select></label></div><div className={styles.previewScroll} tabIndex={0} role="region" aria-label="Prévia da edição"><iframe key={`${view}-${mobile}`} title={`Prévia ${mobile?"mobile":"desktop"} da jornada`} src={`/admin/jornadas/${event.id}/previsualizar?embed=1&view=${view}`} width={mobile?390:1100} height={900} className={styles.previewFrame}/></div></>;
}
