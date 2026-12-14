import { requirePagePermission } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { JourneyEditor } from "@/components/journeys/journey-editor";
import { findJourney } from "@/server/journeys";
import { notFound } from "next/navigation";
export default async function Editar({params}:{params:Promise<{id:string}>}){const account=await requirePagePermission("events:update");const{id}=await params;let event;try{event=findJourney(id);}catch{notFound();}return <AccountFrame account={account} title="Editar jornada"><JourneyEditor initial={event}/></AccountFrame>;}
