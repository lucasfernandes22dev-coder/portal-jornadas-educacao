"use client";
import {useEffect,useState,type FormEvent} from "react";
import type {PortalEvent} from "@/lib/types";
import type {JourneySummary} from "@/lib/journeys/summary";
import {postJson} from "@/lib/api-client";
export type JourneyEditorData={event:PortalEvent;summary:JourneySummary};
export type JourneyDialogProps={initial:PortalEvent;onClose:()=>void;onSaved:(data:JourneyEditorData)=>void};
export function useUnsavedChanges(dirty:boolean){
 useEffect(()=>{if(!dirty)return;const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue="";};window.addEventListener("beforeunload",warn);return()=>window.removeEventListener("beforeunload",warn);},[dirty]);
}
export function useJourneyDialog({initial,onClose,onSaved}:JourneyDialogProps,scope:"event"|"registration"){
 const [event,setEvent]=useState(initial),[dirty,setDirty]=useState(false),[pending,setPending]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[discard,setDiscard]=useState(false);
 useUnsavedChanges(dirty);
 function update(next:PortalEvent){setEvent(next);setDirty(true);setNotice("");}
 function close(){if(pending)return;if(dirty)setDiscard(true);else onClose();}
 async function save(e:FormEvent){e.preventDefault();setPending(true);setError("");try{const result=await postJson("/api/admin/jornadas",{action:"save",scope,event,expectedRevision:event.journey!.revision});setDirty(false);onSaved(result);}catch(failure){setError((failure as Error).message);}finally{setPending(false);}}
 return {event,update,pending,setPending,error,setError,notice,setNotice,discard,setDiscard,close,save};
}
