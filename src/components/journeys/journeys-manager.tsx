"use client";
import dynamic from "next/dynamic";
import {useCallback,useMemo,useRef,useState} from "react";
import {categories,categoryOf,themes} from "@/data/formations";
import type {JourneySummary} from "@/lib/journeys/summary";
import type {PortalEvent} from "@/lib/types";
import {JourneyManagementCard} from "./journey-management-card";
import {DialogLoading} from "./editor-dialog";
import type {JourneyEditorData} from "./use-journey-dialog";
import styles from "./management.module.css";
const loadEvent=()=>import("./journey-event-dialog"),loadRegistration=()=>import("./journey-registration-dialog");
const EventDialog=dynamic(()=>loadEvent().then(m=>m.JourneyEventDialog),{ssr:false});
const RegistrationDialog=dynamic(()=>loadRegistration().then(m=>m.JourneyRegistrationDialog),{ssr:false});
const loadCreate=()=>import("./journey-create-dialog");
const CreateDialog=dynamic(()=>loadCreate().then(m=>m.JourneyCreateDialog),{ssr:false});
export const publicationLabels={draft:"Rascunho",published:"Publicada",archived:"Arquivada"};
type Editor={id:string;kind:"event"|"registration";event?:PortalEvent;error?:string};
export function JourneysManager({initial}:{initial:JourneySummary[]}){
 const [journeys,setJourneys]=useState(initial),[creating,setCreating]=useState<"loading"|"open"|null>(null),[createError,setCreateError]=useState(""),[editor,setEditor]=useState<Editor|null>(null),[notice,setNotice]=useState("");
 async function create(){setCreating("loading");setCreateError("");try{await loadCreate();setCreating(current=>current?"open":null);}catch(error){setCreateError((error as Error).message);}}
 const [search,setSearch]=useState(""),[category,setCategory]=useState(""),[theme,setTheme]=useState(""),[year,setYear]=useState(""),[status,setStatus]=useState("");const request=useRef<AbortController|null>(null);
 const changed=useCallback((summary:JourneySummary|undefined,deletedId?:string)=>{setJourneys(current=>deletedId?current.filter(j=>j.id!==deletedId):summary?current.some(j=>j.id===summary.id)?current.map(j=>j.id===summary.id?summary:j):[summary,...current]:current);setNotice(deletedId?"Edição excluída.":"Evento atualizado.");},[]);
 const close=useCallback(()=>{request.current?.abort();setEditor(null);},[]);
 const open=useCallback(async(id:string,kind:"event"|"registration")=>{
  request.current?.abort();const controller=new AbortController();request.current=controller;setEditor({id,kind});
  try{const responsePromise=fetch(`/api/admin/jornadas?id=${encodeURIComponent(id)}`,{cache:"no-store",signal:controller.signal});const [response]=await Promise.all([responsePromise,kind==="event"?loadEvent():loadRegistration()]);const data=await response.json();if(!response.ok)throw new Error(data.error||"Não foi possível carregar este evento.");if(!controller.signal.aborted)setEditor({id,kind,event:data.event});}
  catch(error){if(!controller.signal.aborted)setEditor({id,kind,error:(error as Error).message});}
 },[]);
 const saved=useCallback((data:JourneyEditorData)=>{changed(data.summary);setEditor(null);},[changed]);
 const years=useMemo(()=>[...new Set(journeys.map(j=>j.year))].sort((a,b)=>b-a),[journeys]);
 const filtered=useMemo(()=>{const query=search.toLocaleLowerCase("pt-BR");return journeys.filter(j=>(!query||`${j.title} ${j.name}`.toLocaleLowerCase("pt-BR").includes(query))&&(!category||categoryOf(j.themeId).id===category)&&(!theme||j.themeId===theme)&&(!year||String(j.year)===year)&&(!status||j.publication===status));},[journeys,search,category,theme,year,status]);
 return <div className={styles.board}><div className={styles.toolbar}><div><h2>Edições cadastradas</h2><p className="small muted">Informações públicas e inscrições em editores independentes.</p></div><button type="button" className="button" onClick={()=>void create()}>Criar novo evento</button></div>
 <div className={styles.filters}><label>Pesquisar por título<input value={search} maxLength={200} onChange={e=>setSearch(e.target.value)}/></label><label>Categoria<select value={category} onChange={e=>{setCategory(e.target.value);setTheme("");}}><option value="">Todas</option>{categories.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></label><label>Formação<select value={theme} onChange={e=>setTheme(e.target.value)}><option value="">Todas</option>{themes.filter(t=>!category||t.categoryId===category).map(t=><option key={t.id} value={t.id}>{t.title}</option>)}</select></label><label>Ano<select value={year} onChange={e=>setYear(e.target.value)}><option value="">Todos</option>{years.map(y=><option key={y} value={y}>{y||"A definir"}</option>)}</select></label><label>Situação de publicação<select value={status} onChange={e=>setStatus(e.target.value)}><option value="">Todas</option>{Object.entries(publicationLabels).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label></div>
 <p role="status" className="small muted">{notice||`${filtered.length} edição(ões) encontrada(s)`}</p>
 {filtered.length?<div className={styles.grid}>{filtered.map(journey=><JourneyManagementCard key={journey.id} journey={journey} onOpen={open} onChanged={changed}/>)}</div>:<p className="notice">Nenhum evento encontrado para estes filtros.</p>}
 {creating==="loading"&&<DialogLoading title="Criar novo evento" onClose={()=>setCreating(null)} error={createError}/>}{creating==="open"&&<CreateDialog onClose={()=>setCreating(null)} onCreated={summary=>{changed(summary);setCreating(null);setNotice("Rascunho criado. Complete as informações em Editar evento e Editar inscrição.");}}/>}
 {editor&&!editor.event&&<DialogLoading title={editor.kind==="event"?"Editar evento":"Editar inscrição"} onClose={close} error={editor.error}/>}
 {editor?.event&&(editor.kind==="event"?<EventDialog initial={editor.event} onClose={close} onSaved={saved}/>:<RegistrationDialog initial={editor.event} onClose={close} onSaved={saved}/>)}
 </div>;
}
