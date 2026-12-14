import type { CSSProperties } from "react";
import type { PortalEvent } from "../types";
import type { ArtSlot } from "./types";
export const artSpecs: Record<ArtSlot,{label:string;purpose:string;width:number;height:number;minWidth:number;minHeight:number}> = {
  banner:{label:"Banner principal",purpose:"Abertura da página da edição e fluxo de inscrição",width:1920,height:720,minWidth:640,minHeight:240},
  cover:{label:"Capa do evento",purpose:"Cartões da agenda e de Minhas Inscrições",width:1200,height:675,minWidth:320,minHeight:180},
  seal:{label:"Selo ou logotipo da jornada",purpose:"Identificação temática da edição",width:800,height:800,minWidth:128,minHeight:128},
  poster:{label:"Arte de divulgação",purpose:"Peça de divulgação na página da edição",width:1080,height:1350,minWidth:270,minHeight:338},
  background:{label:"Fundo decorativo",purpose:"Fundo temático de cabeçalhos e cartões",width:1920,height:1080,minWidth:640,minHeight:360},
  icon:{label:"Símbolo temático",purpose:"Símbolo central do selo e destaques temáticos",width:400,height:400,minWidth:64,minHeight:64},
};
export const artSlots = Object.keys(artSpecs) as ArtSlot[];
export const imageLimits = {bytes:5*1024*1024,pixels:24_000_000,dimension:6000,assetsPerEdition:120,totalBytes:1024*1024*1024};
export function luminance(hex:string) {
  const rgb=[1,3,5].map((index)=>parseInt(hex.slice(index,index+2),16)/255).map((value)=>value<=0.04045?value/12.92:((value+0.055)/1.055)**2.4);
  return rgb[0]*0.2126+rgb[1]*0.7152+rgb[2]*0.0722;
}
export function contrast(a:string,b:string) {const x=luminance(a),y=luminance(b);return(Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);}
export const readableOn=(color:string)=>contrast(color,"#FFFFFF")>=contrast(color,"#000000")?"#FFFFFF":"#000000";
export function editionStyle(event:PortalEvent):CSSProperties|undefined {
  const palette=event.journey?.identity.palette;
  if(!palette)return undefined;
  return {
    "--theme":palette.primary,"--theme-text":readableOn(palette.primary),"--theme-soft":palette.background,
    "--edition-ink":readableOn(palette.background),"--edition-secondary":palette.secondary,"--edition-accent":palette.accent,
    "--seal-color":event.themeId==="paz"?palette.secondary:palette.primary,
    "--seal-ink":readableOn(event.themeId==="paz"?palette.secondary:palette.primary),
    "--seal-symbol":readableOn(event.themeId==="paz"?palette.secondary:palette.primary),
    "--ribbon-1":palette.primary,"--ribbon-2":palette.secondary,"--ribbon-3":palette.accent,"--ribbon-4":palette.complementary||palette.secondary,
  } as CSSProperties;
}
export const artUrl=(event:PortalEvent,slot:ArtSlot)=>event.journey?.identity.arts[slot]?`/api/jornadas/artes/${encodeURIComponent(event.journey.identity.arts[slot]!)}?edicao=${encodeURIComponent(event.id)}`:undefined;
