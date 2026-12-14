"use client";
import {useEffect,useId,useRef,type ReactNode} from "react";
import {X} from "lucide-react";
import styles from "./management.module.css";
export function EditorDialog({title,children,footer,onRequestClose,compact=false,busy=false}:{title:string;children:ReactNode;footer?:ReactNode;onRequestClose:()=>void;compact?:boolean;busy?:boolean}){
 const ref=useRef<HTMLDialogElement>(null),heading=useRef<HTMLHeadingElement>(null),id=useId();
 useEffect(()=>{const dialog=ref.current!,opener=document.activeElement;dialog.showModal();heading.current?.focus();return()=>{if(dialog.open)dialog.close();if(opener instanceof HTMLElement&&opener.isConnected)opener.focus();};},[]);
 return <dialog ref={ref} className={`${styles.dialog} ${compact?styles.compact:""}`} aria-labelledby={id} aria-busy={busy} onCancel={event=>{event.preventDefault();if(!busy)onRequestClose();}} onClick={event=>{if(event.target!==event.currentTarget||busy)return;const rect=event.currentTarget.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)onRequestClose();}}><div className={styles.dialogInner}><header className={styles.dialogHeader}><h2 ref={heading} tabIndex={-1} id={id}>{title}</h2><button type="button" className="icon-button" aria-label="Fechar janela" title="Fechar janela" disabled={busy} onClick={onRequestClose}><X aria-hidden="true" size={20}/></button></header><div className={styles.dialogBody}>{children}</div>{footer&&<footer className={styles.dialogFooter}>{footer}</footer>}</div></dialog>;
}
export function DialogLoading({title,onClose,error}:{title:string;onClose:()=>void;error?:string}){
 return <EditorDialog title={title} onRequestClose={onClose} compact><p role={error?"alert":"status"}>{error||"Carregando as informações desta jornada…"}</p></EditorDialog>;
}
export function DiscardChanges({onKeep,onDiscard}:{onKeep:()=>void;onDiscard:()=>void}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const opener=document.activeElement;ref.current?.focus();return()=>{if(opener instanceof HTMLElement&&opener.isConnected)opener.focus();};},[]);
 return <div ref={ref} tabIndex={-1} className="notice" role="alert"><p>Existem alterações não salvas. Deseja descartá-las?</p><div className="button-row"><button type="button" className="button button-outline" onClick={onKeep}>Continuar editando</button><button type="button" className="button button-danger" onClick={onDiscard}>Descartar alterações</button></div></div>;
}
