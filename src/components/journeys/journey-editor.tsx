"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { PortalEvent } from "@/lib/types";
import { postJson } from "@/lib/api-client";
import { usePortal } from "../portal-provider";
import {IdentityEditor} from "./identity-editor";
import type {ArtSlot} from "@/lib/journeys/types";
import styles from "./journeys.module.css";
import {GeneralFields,ProgramFields,RegistrationFields} from "./edition-fields";
export function JourneyEditor({ initial }: { initial:PortalEvent }) {
  const [event,setEvent]=useState(initial),[pending,setPending]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
  const {refresh}=usePortal();
  const [step,setStep]=useState(0);
  async function upload(slot:ArtSlot,file:File){setPending(true);setError("");setNotice("");try{const saved=await postJson("/api/admin/jornadas",{action:"save",event,expectedRevision:event.journey!.revision});setEvent(saved.event);const body=new FormData();body.set("file",file);body.set("revision",String(saved.event.journey.revision));const response=await fetch(`/api/admin/jornadas/${event.id}/artes/${slot}`,{method:"POST",body});const result=await response.json();if(!response.ok)throw new Error(result.error);setEvent(result.event);await refresh();setNotice("Arte salva nesta edição.");}catch(failure){setError((failure as Error).message);}finally{setPending(false);}}
  async function save(e:FormEvent<HTMLFormElement>){e.preventDefault();setPending(true);setError("");setNotice("");try{const data=await postJson("/api/admin/jornadas",{action:"save",event,expectedRevision:event.journey!.revision});setEvent(data.event);setNotice(data.event.journey.publication==="draft"?"Rascunho salvo. Você pode continuar depois.":"Alterações salvas nesta edição.");await refresh();}catch(failure){setError((failure as Error).message);}finally{setPending(false);}}
  return <>
    <Link className="text-link" href="/admin/jornadas">Voltar à Gestão de Formações</Link>
    <p><Link className="text-link" href={`/admin/jornadas/${event.id}/previsualizar`}>Pré-visualizar a última versão salva</Link></p>
    <p className="notice">Rascunhos podem ficar incompletos e não aparecem na agenda. Use somente dados sintéticos nesta etapa.</p>
    <nav className={styles.steps} aria-label="Etapas da edição">{["Informações gerais","Identidade Visual","Programação","Inscrições"].map((label,index)=><button key={label} type="button" disabled={pending} className={`button ${step===index?"":"button-outline"}`} aria-current={step===index?"step":undefined} onClick={()=>setStep(index)}>{label}</button>)}</nav>
    <form className="form-card" onSubmit={save}><fieldset disabled={pending}><legend>Edição da jornada</legend>{step===0?<GeneralFields event={event} onChange={setEvent}/>:step===1?<IdentityEditor event={event} onChange={setEvent} onUpload={upload}/>:step===2?<ProgramFields event={event} onChange={setEvent}/>:<RegistrationFields event={event} onChange={setEvent}/>}</fieldset>{error&&<p className="error-message" role="alert">{error}</p>}{notice&&<p role="status">{notice}</p>}<button className="button" disabled={pending}>{pending?"Salvando…":event.journey!.publication==="draft"?"Salvar rascunho":"Salvar alterações"}</button></form>
  </>;
}
