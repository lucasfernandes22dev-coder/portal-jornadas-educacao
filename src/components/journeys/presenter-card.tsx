import Image from "next/image";
import {UserRound} from "lucide-react";
import type {PortalEvent} from "@/lib/types";
import type {Presenter} from "@/lib/journeys/types";
import {presenterPhotoUrl} from "@/lib/journeys/presenters";
import {editionStyle} from "@/lib/journeys/identity";
import styles from "./presenters.module.css";
export function PresenterCard({event,presenter,preview=false}:{event:PortalEvent;presenter:Presenter;preview?:boolean}){
 const photo=presenterPhotoUrl(event.id,presenter),position=presenter.photoPosition||{x:50,y:50};
 return <article className={`${styles.card} theme-${event.themeId}`} style={editionStyle(event)} aria-label={presenter.name||"Prévia do palestrante"}>
  <div className={styles.photo}>{photo?<Image unoptimized loading="lazy" src={photo} alt={presenter.name?`Retrato de ${presenter.name}`:"Fotografia selecionada"} width={800} height={1000} style={{objectPosition:`${position.x}% ${position.y}%`}}/>:<div className={styles.placeholder} role="img" aria-label="Sem fotografia"><UserRound size={72} aria-hidden="true"/></div>}</div>
  <div className={styles.caption}><h3>{presenter.name||(preview?"Nome do palestrante":"Não informado")}</h3><p className={styles.role}><strong>{presenter.role||(preview?"Função ou cargo":"Função não informada")}</strong></p>{presenter.institution&&<p className={styles.institution}>{presenter.institution}</p>}{presenter.biography&&<p className={styles.biography}>{presenter.biography}</p>}</div>
 </article>;
}
export function PresentersSection({event}:{event:PortalEvent}){
 const presenters=event.journey?.presenters||[];
 if(!presenters.length)return null;
 return <section className={styles.section} aria-labelledby={`presenters-${event.id}`}><div className="eyebrow">QUEM COMPARTILHA CONHECIMENTO</div><h2 id={`presenters-${event.id}`}>Palestrantes</h2><div className={styles.grid}>{presenters.map(p=><PresenterCard key={p.id} event={event} presenter={p}/>)}</div></section>;
}
