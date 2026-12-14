"use client";
import {useState,useId,type FormEvent} from "react";
import {themes} from "@/data/demo";
import type {ThemeId} from "@/lib/types";
import type {JourneySummary} from "@/lib/journeys/summary";
import {postJson} from "@/lib/api-client";
import {ThemeSeal} from "../theme-seal";
import {EditorDialog,DiscardChanges} from "./editor-dialog";
import styles from "./management.module.css";
import {useUnsavedChanges} from "./use-journey-dialog";
export function JourneyCreateDialog({onClose,onCreated}:{onClose:()=>void;onCreated:(summary:JourneySummary)=>void}){
 const [theme,setTheme]=useState<ThemeId|null>(null),[title,setTitle]=useState(""),[year,setYear]=useState(Number(new Intl.DateTimeFormat("en",{timeZone:"America/Fortaleza",year:"numeric"}).format(new Date()))),[pending,setPending]=useState(false),[error,setError]=useState(""),[discard,setDiscard]=useState(false);const id=useId();
 const dirty=!!theme||!!title||year!==Number(new Intl.DateTimeFormat("en",{timeZone:"America/Fortaleza",year:"numeric"}).format(new Date()));
 useUnsavedChanges(dirty);
 function close(){if(dirty)setDiscard(true);else onClose();}
 async function submit(event:FormEvent){event.preventDefault();if(!theme){setError("Selecione um dos quatro modelos institucionais.");return;}setPending(true);setError("");try{const result=await postJson("/api/admin/jornadas",{action:"create",themeId:theme,title,year});onCreated(result.summary);}catch(failure){setError((failure as Error).message);}finally{setPending(false);}}
 return <EditorDialog title="Criar nova jornada" compact onRequestClose={close} busy={pending} footer={<><button type="button" className="button button-outline" disabled={pending} onClick={close}>Cancelar</button><button form={id} className="button" disabled={pending}>{pending?"Criando…":"Criar rascunho"}</button></>}><p>Escolha um modelo oficial e identifique a edição. Os demais dados podem ser completados depois.</p><form id={id} onSubmit={submit}><fieldset disabled={pending}><legend>Modelo institucional *</legend><div className={styles.models}>{themes.map(item=><button key={item.id} type="button" className={`${styles.model} theme-${item.id}`} aria-pressed={theme===item.id} onClick={()=>setTheme(item.id)}><ThemeSeal theme={item.id} size={58}/><span>{item.title}</span></button>)}</div><label>Título da edição *<input required maxLength={200} value={title} onChange={e=>setTitle(e.target.value)}/></label><label>Ano *<input required type="number" min={1900} max={2200} value={year} onChange={e=>setYear(Number(e.target.value))}/></label></fieldset></form>{error&&<p role="alert" className="error-message">{error}</p>}{discard&&<DiscardChanges onKeep={()=>setDiscard(false)} onDiscard={onClose}/>}</EditorDialog>;
}
