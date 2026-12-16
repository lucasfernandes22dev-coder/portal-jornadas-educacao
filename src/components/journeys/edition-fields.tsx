"use client";
import {categories,themes} from "@/data/formations";
import type {PortalEvent,Activity,ThemeId} from "@/lib/types";
import {originalPalettes} from "@/lib/journeys/model";
type Props={event:PortalEvent;onChange:(e:PortalEvent)=>void};
export function GeneralFields({event:e,onChange}:Props){
 const j=e.journey!;
 const field=(key:"title"|"description"|"date"|"time"|"endTime"|"city"|"location",label:string,type="text",large=false)=><label key={key} className={large?"span-2":undefined}>{label}{large?<textarea maxLength={20000} value={e[key]} onChange={v=>onChange({...e,[key]:v.target.value})}/>:<input type={type} maxLength={200} value={e[key]} onChange={v=>onChange({...e,[key]:v.target.value})}/>}</label>;
 const detail=(key:"name"|"year"|"endDate"|"hours"|"longDescription"|"audience"|"address"|"extra",label:string,type="text",large=false)=><label key={key} className={large?"span-2":undefined}>{label}{large?<textarea maxLength={20000} value={j[key]} onChange={v=>onChange({...e,journey:{...j,[key]:v.target.value}})}/>:<input type={type} maxLength={200} min={0} max={key==="year"?2200:10000} step={key==="hours"?"0.5":undefined} value={j[key]||""} onChange={v=>onChange({...e,journey:{...j,[key]:type==="number"?Number(v.target.value):v.target.value}})}/>}</label>;
 return <><p>* Obrigatório ao publicar. O rascunho pode ficar incompleto. Os demais campos são opcionais.</p><div className="form-grid">
 <label>Formação *<select value={e.themeId} onChange={v=>{const themeId=v.target.value as ThemeId;onChange({...e,themeId,journey:{...j,identity:{palette:structuredClone(originalPalettes[themeId]),arts:{}}}});}}>{categories.map(c=><optgroup key={c.id} label={c.title}>{themes.filter(t=>t.categoryId===c.id).map(t=><option value={t.id} key={t.id}>{t.title}</option>)}</optgroup>)}</select><span className="field-help">Mudar a formação restaura as cores e artes originais da opção selecionada.</span></label>
 {detail("name","Nome da formação *")}{field("title","Título específico da edição *")}{detail("year","Ano *","number")}{field("description","Descrição resumida *","text",true)}{detail("longDescription","Sobre este encontro (descrição completa, opcional)","text",true)}{detail("hours","Carga horária (opcional)","number")}
 <label>Modalidade *<select value={e.modality} onChange={v=>onChange({...e,modality:v.target.value as PortalEvent["modality"]})}><option>Presencial</option><option>Online</option><option>Híbrida</option></select></label>
 {detail("audience","Público-alvo (opcional)")}{field("date","Data inicial *","date")}{detail("endDate","Data final *","date")}{field("time","Horário inicial *","time")}{field("endTime","Horário final *","time")}{field("city","Município (obrigatório presencial/híbrida)")}{field("location","Local de realização (obrigatório presencial/híbrida)")}{detail("address","Endereço (opcional)")}{detail("extra","Informações complementares (opcional)","text",true)}
 </div></>;
}
const kinds:Record<NonNullable<Activity["kind"]>,string>={palestra:"Palestra",oficina:"Oficina",mesa:"Mesa-redonda",intervalo:"Intervalo",abertura:"Abertura",encerramento:"Encerramento",outra:"Outra"};
export function ProgramFields({event:e,onChange,registrationControls=true,includePresenters=true}:Props&{registrationControls?:boolean;includePresenters?:boolean}){
 const j=e.journey!;
 function activity(index:number,patch:Partial<Activity>){onChange({...e,activities:e.activities.map((a,i)=>i===index?{...a,...patch}:a)});}
 function move(index:number,direction:number){const activities=[...e.activities],target=index+direction;if(target<0||target>=activities.length)return;[activities[index],activities[target]]=[activities[target],activities[index]];onChange({...e,activities});}
 return <><h2>{includePresenters?"Programação e equipe":"Programação"}</h2><p>Atividades são opcionais. Uma jornada simples recebe apenas a inscrição geral.</p>
 <label>Programação complementar (texto opcional)<textarea maxLength={20000} value={e.program} onChange={v=>onChange({...e,program:v.target.value})}/></label>
 {includePresenters&&<><label>Equipe formadora (texto opcional)<textarea maxLength={20000} value={e.speakers} onChange={v=>onChange({...e,speakers:v.target.value})}/></label>
 <h3>Palestrantes e responsáveis</h3>{j.presenters.map((p,i)=><fieldset key={p.id}><legend>Palestrante {i+1}</legend><label>Nome do palestrante<input value={p.name} maxLength={200} onChange={v=>onChange({...e,journey:{...j,presenters:j.presenters.map((item,n)=>n===i?{...item,name:v.target.value}:item)}})}/></label><label>Apresentação (opcional)<textarea value={p.biography} maxLength={20000} onChange={v=>onChange({...e,journey:{...j,presenters:j.presenters.map((item,n)=>n===i?{...item,biography:v.target.value}:item)}})}/></label><button type="button" className="text-link" onClick={()=>onChange({...e,journey:{...j,presenters:j.presenters.filter((_,n)=>n!==i)}})}>Remover palestrante {i+1}</button></fieldset>)}
 {j.presenters.map((p,i)=><label key={`role-${p.id}`}>Função ou cargo do palestrante {i+1} *<input value={p.role||""} maxLength={200} onChange={v=>onChange({...e,journey:{...j,presenters:j.presenters.map((item,n)=>n===i?{...item,role:v.target.value}:item)}})}/></label>)}
 <button type="button" className="button button-outline" disabled={j.presenters.length>=50} onClick={()=>onChange({...e,journey:{...j,presenters:[...j.presenters,{id:crypto.randomUUID(),name:"",role:"",biography:""}]}})}>Adicionar palestrante</button></>}
 <h3>Atividades internas</h3>{e.activities.map((a,i)=><fieldset key={a.id}><legend>Atividade {i+1}</legend><div className="form-grid">
 <label>Título da atividade *<input value={a.title} maxLength={200} onChange={v=>activity(i,{title:v.target.value})}/></label>
 <label>Tipo<select value={a.kind||"oficina"} onChange={v=>activity(i,{kind:v.target.value as Activity["kind"]})}>{Object.entries(kinds).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
 <label>Descrição (opcional)<textarea value={a.description||""} maxLength={20000} onChange={v=>activity(i,{description:v.target.value})}/></label>
 <label>Data da atividade<input type="date" value={a.date||e.date} onChange={v=>activity(i,{date:v.target.value,kind:a.kind||"oficina"})}/></label>
 <label>Início da atividade<input type={a.kind?"time":"text"} value={a.time} onChange={v=>activity(i,{time:v.target.value})}/></label><label>Fim da atividade<input type="time" value={a.endTime||""} onChange={v=>activity(i,{endTime:v.target.value,kind:a.kind||"oficina"})}/></label>
 <label>Sala ou local (opcional)<input value={a.room||""} maxLength={200} onChange={v=>activity(i,{room:v.target.value})}/></label>
 <label>Palestrante ou responsável (opcional)<input list={`equipe-${e.id}`} value={a.speaker} maxLength={200} onChange={v=>activity(i,{speaker:v.target.value})}/></label>
 {registrationControls&&<><label>Vagas da atividade<input type="number" min={0} max={10000} value={a.capacity} onChange={v=>activity(i,{capacity:Number(v.target.value)})}/></label>
 <label className="checkbox-row"><input type="checkbox" checked={a.requiresRegistration!==false} onChange={v=>activity(i,{requiresRegistration:v.target.checked})}/>Exigir inscrição específica nesta atividade</label></>}
 </div><div className="button-row"><button type="button" className="text-link" disabled={i===0} onClick={()=>move(i,-1)}>Mover atividade {i+1} para cima</button><button type="button" className="text-link" disabled={i===e.activities.length-1} onClick={()=>move(i,1)}>Mover atividade {i+1} para baixo</button><button type="button" className="text-link" onClick={()=>onChange({...e,activities:e.activities.filter((_,n)=>n!==i)})}>Remover atividade {i+1}</button></div></fieldset>)}
 <datalist id={`equipe-${e.id}`}>{j.presenters.filter(p=>p.name).map(p=><option key={p.id} value={p.name}/>)}</datalist>
 <button type="button" className="button button-outline" disabled={e.activities.length>=100} onClick={()=>onChange({...e,activities:[...e.activities,{id:crypto.randomUUID(),title:"",kind:"oficina",description:"",date:e.date,time:"",endTime:"",room:"",speaker:"",capacity:0,requiresRegistration:registrationControls}]})}>Adicionar atividade</button></>;
}
export function RegistrationFields({event:e,onChange}:Props){
 const j=e.journey!,r=j.restrictions;
 return <><h2>Vagas e inscrições</h2><p>Horários de Brasília. Campos marcados com * são obrigatórios ao publicar. Restrições vazias permitem qualquer vínculo institucional existente, inclusive com informações profissionais opcionais não preenchidas.</p><div className="form-grid">
 <label>Quantidade total de vagas *<input type="number" min={0} max={10000} value={e.capacity} onChange={v=>onChange({...e,capacity:Number(v.target.value)})}/></label>
 <label>Abertura das inscrições *<input type="date" value={e.registrationStart} onChange={v=>onChange({...e,registrationStart:v.target.value})}/></label><label>Horário de abertura *<input type="time" value={j.registrationOpenTime} onChange={v=>onChange({...e,journey:{...j,registrationOpenTime:v.target.value}})}/></label>
 <label>Encerramento das inscrições *<input type="date" value={e.registrationEnd} onChange={v=>onChange({...e,registrationEnd:v.target.value})}/></label><label>Horário de encerramento *<input type="time" value={j.registrationCloseTime} onChange={v=>onChange({...e,journey:{...j,registrationCloseTime:v.target.value}})}/></label>
 <label className="checkbox-row"><input type="checkbox" checked={e.closed} onChange={v=>onChange({...e,closed:v.target.checked})}/>Encerrar inscrições manualmente</label>
 </div><h3>Restrições institucionais (opcionais)</h3><p>Somente preencha quando a elegibilidade depender do dado. Os valores devem coincidir com o cadastro institucional; a conferência é feita no servidor.</p><div className="form-grid">
 {(["gre","city","school"] as const).map((key,i)=><label key={key}>{["GRE elegível","Município elegível","Escola elegível"][i]}<input maxLength={200} value={r[key]} onChange={v=>onChange({...e,journey:{...j,restrictions:{...r,[key]:v.target.value}}})}/></label>)}
 {(["functions","academic"] as const).map((key,i)=><label key={key}>{["Funções elegíveis","Formações acadêmicas elegíveis"][i]}<textarea placeholder="Um valor por linha; vazio permite todos" value={r[key].join("\n")} maxLength={10000} onChange={v=>onChange({...e,journey:{...j,restrictions:{...r,[key]:v.target.value.split("\n")}}})}/></label>)}
 </div></>;
}
