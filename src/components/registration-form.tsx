"use client";
import {useState,type FormEvent} from "react";
import Link from "next/link";
import {CheckCircle2,FlaskConical} from "lucide-react";
import {activeCount,eventStatus,registrationError} from "@/lib/domain";
import type {AccountView} from "@/lib/account-types";
import type {Registration,PortalEvent} from "@/lib/types";
import {registrationConfigFor,institutionalValues,missingInstitutional,validateAnswers,type AnswerValue} from "@/lib/journeys/registration-config";
import {usePortal} from "./portal-provider";
import {Breadcrumb,EmptyState,PageHeading} from "./ui";
import {EditionSeal,EditionImage,editionClass} from "./journeys/edition-art";
import {artUrl,editionStyle} from "@/lib/journeys/identity";
import {InstitutionalRegistrationFields} from "./journeys/institutional-registration-fields";
import {RegistrationQuestions} from "./journeys/registration-questions";

export function RegistrationForm({eventId,account,eventOverride,preview=false}:{eventId:string;account:AccountView;eventOverride?:PortalEvent;preview?:boolean}){
 const {state,dispatch}=usePortal(),event=eventOverride||state.events.find(e=>e.id===eventId);
 const [linkId,setLinkId]=useState(account.links[0]?.id||""),[emailConfirmation,setEmailConfirmation]=useState(""),[activityIds,setActivityIds]=useState<string[]>([]),[aware,setAware]=useState(false),[answers,setAnswers]=useState<Record<string,AnswerValue>>({}),[error,setError]=useState(""),[success,setSuccess]=useState(false),[pending,setPending]=useState(false);
 const link=account.links.find(l=>l.id===linkId);
 if(!event)return <div className="container page-content"><EmptyState title="Evento não encontrado"><Link href="/eventos">Voltar à agenda.</Link></EmptyState></div>;
 const config=registrationConfigFor(event),missing=missingInstitutional(config,institutionalValues(account,link));
 const registered=state.registrations.some(r=>r.eventId===eventId&&r.participantId===account.personId&&r.status==="inscrito");
 if(success)return <div className={`container page-content ${editionClass(event)}`} style={editionStyle(event)}><div className="success-card">{event.journey&&<EditionSeal event={event} size={90}/>}<CheckCircle2 size={54}/><div className="eyebrow">SIMULAÇÃO CONCLUÍDA</div><h1>Seu próximo encontro está marcado.</h1><p>Inscrição fictícia em <strong>{event.title}</strong>.</p>{config.confirmation&&<p style={{whiteSpace:"pre-line"}}>{config.confirmation}</p>}<p>Nenhum e-mail foi enviado. A inscrição foi salva na base local e pode ser acompanhada na sua área.</p><Link href="/participante/inscricoes" className="button">Ver minhas inscrições</Link></div></div>;
 if(!preview&&(registered||eventStatus(event,state.registrations)!=="Inscrições abertas"))return <div className="container page-content"><EmptyState title={registered?"Você já está nesta jornada.":"Inscrição indisponível"}>{registered?"O participante de exemplo já possui uma inscrição ativa.":eventStatus(event,state.registrations)} <Link href="/participante/inscricoes">Ver área do participante</Link> ou <Link href="/eventos">explorar a agenda.</Link></EmptyState></div>;
 function answer(id:string,value:AnswerValue|undefined){setAnswers(current=>{const next={...current};if(value===undefined)delete next[id];else next[id]=value;return next;});}
 async function submit(e:FormEvent){e.preventDefault();if(preview){setError("Prévia: inscrições desativadas.");return;}setError("");if(config.fields.email?.visible&&emailConfirmation!==account.email){setError("A confirmação deve ser igual ao e-mail de exemplo do seu perfil.");return;}if(!aware){setError("Confirme a ciência sobre o funcionamento desta demonstração.");return;}if(missing){setError(missing);return;}const result=validateAnswers(config,answers);if(result.error){setError(result.error);return;}
  const registration:Registration={id:`inscricao-${crypto.randomUUID()}`,eventId,participantId:account.personId,professionalLinkId:linkId,activityIds,status:"inscrito",enrollment:link?.enrollment||"",gre:link?.gre||"",city:link?.city||"",school:link?.school||"",function:link?.function||"",inep:link?.inep||"",academic:account.academic,representative:link?.representative||"",nationality:account.nationality,gender:account.gender,formVersion:config.version,answerValues:answers};
  const message=registrationError(event,registration,state.registrations);if(message){setError(message);return;}setPending(true);const failure=await dispatch({type:"register",registration});setPending(false);if(failure){setError(failure);return;}setSuccess(true);
 }
 const activities=event.activities.filter(a=>a.requiresRegistration!==false);
 return <div className={`container page-content narrow ${editionClass(event)}`} style={editionStyle(event)}>
 {event.journey&&<div className={`detail-banner theme-${event.themeId}`} style={editionStyle(event)}>{artUrl(event,"banner")?<EditionImage event={event} slot="banner" alt={event.title}/>:<EditionSeal event={event} size={110}/>}</div>}
 <Breadcrumb current="Inscrição demonstrativa"/>{preview&&<p className="notice">Prévia administrativa com dados sintéticos. Não cria inscrições.</p>}<PageHeading eyebrow="DÊ O PRÓXIMO PASSO" title="Vamos aprender juntos?"><p>{event.title}</p></PageHeading>
 <div className="notice demo-notice"><FlaskConical size={22}/><div><strong>Use somente o participante fictício.</strong><p>Os campos pessoais estão protegidos para impedir o cadastro de pessoas reais. O CPF 000.000.000-00 é inválido e serve apenas como ilustração. Somente dados fictícios são salvos na base local.</p></div></div>
 {config.instructions&&<div className="notice" style={{whiteSpace:"pre-line"}}>{config.instructions}</div>}
 {config.fields.email?.visible&&<button type="button" className="button button-outline mb-6" onClick={()=>setEmailConfirmation(account.email)}>Preencher com dados de exemplo</button>}
 {missing&&<p className="notice" role="status">{missing}</p>}
 <form className="form-card" onSubmit={submit}><p className="small muted">* Campos obrigatórios na demonstração. Dados institucionais são somente para consulta.</p>
 <InstitutionalRegistrationFields account={account} config={config} linkId={linkId} onLinkChange={setLinkId} emailConfirmation={emailConfirmation} onEmailChange={setEmailConfirmation}/>
 <fieldset><legend>{activities.length?"Oficinas opcionais":"Evento sem atividades internas"}</legend>{activities.length?activities.map(activity=>{const remaining=activity.capacity-activeCount(state.registrations,eventId,activity.id);return <label key={activity.id} className="checkbox-row activity-card"><input type="checkbox" disabled={!preview&&remaining<=0} checked={activityIds.includes(activity.id)} onChange={e=>setActivityIds(e.target.checked?[...activityIds,activity.id]:activityIds.filter(id=>id!==activity.id))}/><span><strong>{activity.title}</strong><span className="field-help">{activity.time} · {activity.speaker} · {Math.max(0,remaining)} vagas</span></span></label>;}):<p className="muted">Sua inscrição será feita diretamente no encontro, sem selecionar oficinas.</p>}</fieldset>
 <RegistrationQuestions config={config} values={answers} onChange={answer}/>
 {config.rules&&<div className="notice"><strong>Regras de inscrição</strong><p style={{whiteSpace:"pre-line"}}>{config.rules}</p></div>}
 <div className="notice"><strong>Ciência sobre a demonstração</strong><p>As informações são fictícias e são salvas na base local deste computador. O aviso de privacidade e a base legal da versão real ainda serão validados pela SEE-PB. Esta ciência não representa consentimento genérico.</p></div>
 <label className="checkbox-row"><input type="checkbox" required checked={aware} onChange={e=>setAware(e.target.checked)}/><span>Li o aviso e compreendo que esta é uma inscrição fictícia. *</span></label>
 {error&&<p role="alert" className="error-message">{error}</p>}<div className="button-row"><button type="submit" className="button" disabled={pending||preview||!!missing||!link}>{preview?"Prévia: inscrições desativadas":pending?"Confirmando…":"Confirmar inscrição demonstrativa"}</button><Link href={`/eventos/${eventId}`} className="text-link">Voltar ao evento</Link></div></form></div>;
}
