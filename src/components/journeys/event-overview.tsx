import Link from "next/link";
import {CalendarDays,Clock3,MapPin,UsersRound} from "lucide-react";
import type {PortalEvent,Registration} from "@/lib/types";
import {eventStatus,formatDate,seats} from "@/lib/domain";
import styles from "./event-overview.module.css";
export function RegistrationCallToAction({event,status,preview}:{event:PortalEvent;status:ReturnType<typeof eventStatus>;preview:boolean}){
 return <div className={styles.cta}>{preview?<button className="button" disabled>Prévia: inscrições desativadas</button>:status==="Inscrições abertas"?<Link className="button" href={`/eventos/${event.id}/inscricao`}>Simular inscrição</Link>:<p className="small">{status}. Escolha outro evento na agenda.</p>}</div>;
}
export function EventOverview({event,registrations}:{event:PortalEvent;registrations:Registration[]}){
 return <section className={`${styles.overview} theme-${event.themeId}`} aria-label="Informações do evento"><span className="status">{eventStatus(event,registrations)}</span>
 <dl className={styles.facts}>
  <div><dt><CalendarDays size={18} aria-hidden="true"/>Data</dt><dd>{formatDate(event.date)}{event.journey?.endDate&&event.journey.endDate!==event.date&&` a ${formatDate(event.journey.endDate)}`}</dd></div>
  <div><dt><Clock3 size={18} aria-hidden="true"/>Horário</dt><dd>{event.time} às {event.endTime} · Brasília</dd></div>
  <div><dt><MapPin size={18} aria-hidden="true"/>Local</dt><dd>{event.location||"Não informado"}{event.city&&<><br/>{event.city}</>}</dd></div>
  <div><dt><UsersRound size={18} aria-hidden="true"/>Vagas de exemplo</dt><dd>{seats(event,registrations)} disponíveis de {event.capacity}</dd></div>
 </dl>
 <p className="small muted">Inscrições de {formatDate(event.registrationStart)} a {formatDate(event.registrationEnd)}.{event.journey?.clock==="live"?` Horários: ${event.journey.registrationOpenTime} a ${event.journey.registrationCloseTime} (Brasília).`:" Referência da simulação: 01/12/2026."}</p>
 <p className="small muted">Sem reserva temporária de vaga nesta etapa. A regra de reserva ainda depende de definição institucional.</p>
 </section>;
}
