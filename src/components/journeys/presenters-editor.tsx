"use client";
import type {PortalEvent} from "@/lib/types";
import type {Presenter} from "@/lib/journeys/types";
import {PresenterCard} from "./presenter-card";
import styles from "./presenters.module.css";
export function PresentersEditor({event,onChange,onUpload}:{event:PortalEvent;onChange:(event:PortalEvent)=>void;onUpload:(id:string,file:File)=>Promise<void>}){
 const presenters=event.journey!.presenters;
 function update(index:number,patch:Partial<Presenter>){onChange({...event,journey:{...event.journey!,presenters:presenters.map((p,i)=>i===index?{...p,...patch}:p)}});}
 function move(index:number,direction:number){const next=[...presenters],target=index+direction;[next[index],next[target]]=[next[target],next[index]];onChange({...event,journey:{...event.journey!,presenters:next}});}
 return <><h2>Palestrantes e Equipe</h2><p>Nome completo e função ou cargo são obrigatórios para cada palestrante adicionado. A equipe em texto e as demais informações são opcionais.</p>
 <label>Equipe formadora (texto opcional)<textarea maxLength={20000} value={event.speakers} onChange={e=>onChange({...event,speakers:e.target.value})}/></label>
 {presenters.map((p,index)=><fieldset key={p.id} className={styles.editor}><legend>Palestrante {index+1}</legend><div className={styles.editorGrid}><div>
  <label>Nome completo do palestrante *<input value={p.name} maxLength={200} onChange={e=>update(index,{name:e.target.value})}/></label>
  <label>Função ou cargo *<input value={p.role||""} maxLength={200} onChange={e=>update(index,{role:e.target.value})}/></label>
  <label>Instituição (opcional)<input value={p.institution||""} maxLength={200} onChange={e=>update(index,{institution:e.target.value})}/></label>
  <label>Minibiografia (opcional)<textarea value={p.biography} maxLength={20000} onChange={e=>update(index,{biography:e.target.value})}/></label>
  <label>Fotografia do palestrante {index+1}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{const file=e.target.files?.[0];e.target.value="";if(file)void onUpload(p.id,file);}}/></label>
  <p className="field-help">Recomendado: 800 × 1000 px (4:5), preferencialmente retrato profissional. PNG transparente, JPG ou WebP, até 5 MB. Mínimo 160 × 200 px; máximo 6000 × 6000 px e 24 megapixels. A imagem não será distorcida.</p>
  {p.photoId&&<><div className={styles.position}><label>Enquadramento horizontal {index+1}<input type="range" min={0} max={100} value={p.photoPosition?.x??50} onChange={e=>update(index,{photoPosition:{x:Number(e.target.value),y:p.photoPosition?.y??50}})}/></label><label>Enquadramento vertical {index+1}<input type="range" min={0} max={100} value={p.photoPosition?.y??50} onChange={e=>update(index,{photoPosition:{x:p.photoPosition?.x??50,y:Number(e.target.value)}})}/></label></div><button type="button" className="text-link" onClick={()=>update(index,{photoId:undefined,photoPosition:undefined})}>Remover fotografia {index+1}</button></>}
 </div><div className={styles.preview}><p className="small muted">Prévia do cartão</p><PresenterCard event={event} presenter={p} preview/></div></div>
 <div className="button-row"><button type="button" className="text-link" disabled={index===0} onClick={()=>move(index,-1)}>Mover palestrante {index+1} para cima</button><button type="button" className="text-link" disabled={index===presenters.length-1} onClick={()=>move(index,1)}>Mover palestrante {index+1} para baixo</button><button type="button" className="text-link" onClick={()=>onChange({...event,journey:{...event.journey!,presenters:presenters.filter((_,i)=>i!==index)}})}>Remover palestrante {index+1}</button></div></fieldset>)}
 <button type="button" className="button button-outline" disabled={presenters.length>=50} onClick={()=>onChange({...event,journey:{...event.journey!,presenters:[...presenters,{id:crypto.randomUUID(),name:"",role:"",institution:"",biography:""}]}})}>Adicionar palestrante</button>
 <p className="small muted">Alterar ou remover um palestrante não apaga o texto dos responsáveis já informado nas atividades.</p></>;
}
