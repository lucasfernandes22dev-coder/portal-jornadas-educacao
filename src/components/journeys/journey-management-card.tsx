"use client";
import {memo,type CSSProperties} from "react";
import Link from "next/link";
import {Eye,Settings2,SquarePen,UsersRound} from "lucide-react";
import {categoryOf,formationOf} from "@/data/formations";
import type {JourneySummary} from "@/lib/journeys/summary";
import {JourneyCover} from "./journey-cover";
import {JourneyActions} from "./journey-actions";
import styles from "./management.module.css";
const labels={draft:"Rascunho",published:"Publicada",archived:"Arquivada"};
export const JourneyManagementCard=memo(function JourneyManagementCard({journey,onOpen,onChanged}:{journey:JourneySummary;onOpen:(id:string,kind:"event"|"registration")=>void;onChanged:(summary:JourneySummary|undefined,deletedId?:string)=>void}){
 const titleId=`title-${journey.id}`;
 return <article data-journey-card={journey.id} aria-labelledby={titleId} className={styles.card} style={{"--theme":journey.palette.primary,"--theme-soft":journey.palette.background} as CSSProperties}>
 <div className={styles.cover}><JourneyCover edition={journey} sizes="(max-width:580px) calc(100vw - 72px), (max-width:1400px) 30vw, 330px"/></div>
 <div className={styles.cardBody}><div className={styles.badges}><span className={styles.badge}>{journey.year||"Ano a definir"}</span><span className={styles.badge}>{labels[journey.publication]}</span></div><h3 id={titleId}>{journey.title||"Edição sem título"}</h3><p className={styles.themeName}>{categoryOf(journey.themeId).title} · {formationOf(journey.themeId).title}</p><span className={styles.badge}>{journey.registrationStatus}</span>
 <div className={styles.occupancy}><p><span>{journey.activeRegistrations} inscritos</span><span>{journey.capacity} vagas totais</span></p><progress aria-label="Ocupação das vagas" value={journey.activeRegistrations} max={Math.max(1,journey.capacity)}/></div>
 <div className={styles.cardActions}><button type="button" className={styles.action} onClick={()=>onOpen(journey.id,"event")} title="Editar as informações públicas e a identidade desta edição"><SquarePen size={15} aria-hidden="true"/>Editar evento</button><button type="button" className={styles.action} onClick={()=>onOpen(journey.id,"registration")} title="Configurar vagas, campos e perguntas da inscrição"><Settings2 size={15} aria-hidden="true"/>Editar inscrição</button><Link className={styles.action} prefetch={false} href={journey.publication==="published"?`/eventos/${journey.id}`:`/admin/jornadas/${journey.id}/previsualizar`}><Eye size={15} aria-hidden="true"/>Visualizar</Link><Link className={styles.action} prefetch={false} href={`/admin/eventos?evento=${encodeURIComponent(journey.id)}#inscricoes`}><UsersRound size={15} aria-hidden="true"/>Inscritos</Link><JourneyActions journey={journey} onChanged={onChanged}/></div></div></article>;
});
