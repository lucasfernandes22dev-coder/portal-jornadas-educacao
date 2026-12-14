"use client";
import type {PortalEvent} from "@/lib/types";
import type {ArtSlot,Palette} from "@/lib/journeys/types";
import {artSlots,artSpecs} from "@/lib/journeys/identity";
import {originalPalettes} from "@/lib/journeys/model";
import {ArtPreview} from "./edition-art";
import styles from "./journeys.module.css";
const names:Record<keyof Palette,string>={primary:"Cor principal",secondary:"Cor secundária",accent:"Cor de destaque",complementary:"Cor complementar",background:"Cor de fundo temático"};
export function IdentityEditor({event,onChange,onUpload}:{event:PortalEvent;onChange:(event:PortalEvent)=>void;onUpload:(slot:ArtSlot,file:File)=>Promise<void>}){
 const identity=event.journey!.identity;
 function palette(key:keyof Palette,value:string){onChange({...event,journey:{...event.journey!,identity:{...identity,palette:{...identity.palette,[key]:value}}}});}
 function restore(slot:ArtSlot){const arts={...identity.arts};delete arts[slot];onChange({...event,journey:{...event.journey!,identity:{...identity,arts}}});}
 return <><h2>Identidade Visual</h2><p>Personalização exclusiva desta edição. As marcas institucionais permanecem preservadas. Salve para confirmar as restaurações.</p>
 <div className="form-grid">{(Object.keys(names) as (keyof Palette)[]).map(key=><label key={key}>{names[key]}{key==="complementary"&&" (opcional)"}<span className={styles.color}><input type="color" aria-label={`Seletor: ${names[key]}`} value={/^#[0-9a-f]{6}$/i.test(identity.palette[key])?identity.palette[key]:"#FFFFFF"} onChange={e=>palette(key,e.target.value)}/><input aria-label={`${names[key]} HEX`} maxLength={7} pattern={key==="complementary"?"#[0-9A-Fa-f]{6}|":"#[0-9A-Fa-f]{6}"} value={identity.palette[key]} onChange={e=>palette(key,e.target.value)}/></span></label>)}</div>
 <button type="button" className="button button-outline" onClick={()=>onChange({...event,journey:{...event.journey!,identity:{...identity,palette:structuredClone(originalPalettes[event.themeId])}}})}>Restaurar cores originais</button>
 <div className={styles.models}>{artSlots.map(slot=>{const spec=artSpecs[slot];return <section key={slot} className={styles.art} aria-label={spec.label}><h3>{spec.label}</h3><p>{spec.purpose}</p><p className="small">Recomendado: {spec.width} × {spec.height} px ({slot==="banner"?"8:3":slot==="cover"||slot==="background"?"16:9":slot==="poster"?"4:5":"1:1"}). JPG, PNG ou WebP, até 5 MB. Mínimo {spec.minWidth} × {spec.minHeight} px; máximo 6000 × 6000 e 24 megapixels. A proporção será preservada.</p><ArtPreview event={event} slot={slot}/><label>Substituir {spec.label.toLowerCase()}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>{const file=e.target.files?.[0];e.target.value="";if(file)void onUpload(slot,file);}}/></label><div className="button-row"><button type="button" className="text-link" disabled={!identity.arts[slot]} onClick={()=>restore(slot)}>Remover personalização</button><button type="button" className="text-link" onClick={()=>restore(slot)}>Restaurar arte original</button></div></section>;})}</div></>;
}
