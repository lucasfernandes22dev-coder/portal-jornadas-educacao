"use client";
import {useId,useState} from "react";
import {EditorDialog,DiscardChanges} from "./editor-dialog";
import {useJourneyDialog,type JourneyDialogProps} from "./use-journey-dialog";
import {RegistrationFields} from "./edition-fields";
import {RegistrationConfigEditor} from "./registration-config-editor";
import dynamic from "next/dynamic";
const PreviewContent=dynamic(()=>import("./journey-preview").then(module=>module.PreviewContent),{loading:()=> <p role="status">Carregando a prévia…</p>});
import styles from "./management.module.css";
export function JourneyRegistrationDialog(props:JourneyDialogProps){
 const state=useJourneyDialog(props,"registration"),id=useId(),[preview,setPreview]=useState(false);
 return <EditorDialog title="Editar inscrição" busy={state.pending} onRequestClose={state.close} footer={<><button type="button" className="button button-outline" onClick={()=>setPreview(!preview)} disabled={state.pending}>{preview?"Voltar à configuração":"Pré-visualizar inscrição"}</button><button type="button" className="button button-outline" disabled={state.pending} onClick={state.close}>Cancelar</button><button form={preview?undefined:id} type={preview?"button":"submit"} onClick={preview?state.save:undefined} className="button" disabled={state.pending}>{state.pending?"Salvando…":"Salvar alterações"}</button></>}><p className="small muted">Configuração desta edição. As informações públicas e as artes ficam em Editar evento.</p><form id={id} onSubmit={state.save} hidden={preview}><fieldset disabled={state.pending}><legend className="sr-only">Configuração das inscrições</legend><section className={styles.dialogSection}><RegistrationFields event={state.event} onChange={state.update}/></section><RegistrationConfigEditor event={state.event} onChange={state.update}/></fieldset></form>{preview&&<section className={styles.preview} aria-label="Prévia da inscrição não salva"><p className="notice">Prévia com as alterações atuais e dados sintéticos. Não cria inscrições.</p><PreviewContent event={state.event} view="registration"/></section>}{state.error&&<p role="alert" className="error-message">{state.error}</p>}{state.notice&&<p role="status">{state.notice}</p>}{state.discard&&<DiscardChanges onKeep={()=>state.setDiscard(false)} onDiscard={props.onClose}/>}</EditorDialog>;
}
