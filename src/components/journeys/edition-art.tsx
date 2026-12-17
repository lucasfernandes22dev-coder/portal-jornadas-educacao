import Image from "next/image";
import { formationOf } from "@/data/formations";
import type { PortalEvent } from "@/lib/types";
import type { ArtSlot } from "@/lib/journeys/types";
import {artSpecs,artUrl,editionStyle} from "@/lib/journeys/identity";
import {ThemeSeal} from "../theme-seal";
import {JourneyPattern} from "../journey-pattern";
import {JourneyArtwork} from "../journey-artwork";
import {ThemeSymbol} from "../theme-symbol";
import {JourneyCover} from "./journey-cover";
import styles from "./edition.module.css";
export function EditionImage({event,slot,alt="",thumbnail=false}:{event:PortalEvent;slot:ArtSlot;alt?:string;thumbnail?:boolean}){
 const url=artUrl(event,slot),spec=artSpecs[slot];
 return url?<Image unoptimized src={thumbnail?`${url}&w=640`:url} alt={alt} width={spec.width} height={spec.height} className={styles.image}/>:null;
}
export function EditionSeal({event,size=144}:{event:PortalEvent;size?:number}){
 return artUrl(event,"seal")?<span style={{width:size,height:size,display:"inline-flex",flexShrink:0}}><EditionImage event={event} slot="seal"/></span>:<ThemeSeal theme={event.themeId} size={size} style={editionStyle(event)} iconUrl={artUrl(event,"icon")}/>;
}
export function EditionBackground({event}:{event:PortalEvent}){
 return artUrl(event,"background")?<span className={styles.background}><EditionImage event={event} slot="background"/></span>:<JourneyPattern theme={event.themeId}/>;
}
export function ArtPreview({event,slot}:{event:PortalEvent;slot:ArtSlot}){
 return <div className={`${styles.preview} theme-${event.themeId}`} style={{...editionStyle(event),aspectRatio:`${artSpecs[slot].width}/${artSpecs[slot].height}`}}>
  {slot==="cover"?<JourneyCover edition={event}/>:artUrl(event,slot)?<EditionImage event={event} slot={slot} thumbnail alt={`Prévia: ${artSpecs[slot].label}`}/>:formationOf(event.themeId).provisional&&(slot==="icon"||(slot==="seal"&&!artUrl(event,"icon")))?<span className="small">Sem arte definida</span>:slot==="seal"?<EditionSeal event={event}/>:slot==="poster"?<JourneyArtwork theme={event.themeId}/>:slot==="icon"?<ThemeSymbol theme={event.themeId} size={90}/>:<><EditionBackground event={event}/><EditionSeal event={event} size={90}/></>}
 </div>;
}
export const editionClass=(event:PortalEvent)=>event.journey?styles.scope:"";
