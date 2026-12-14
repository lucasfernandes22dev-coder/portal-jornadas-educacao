import Link from "next/link";
import {notFound} from "next/navigation";
import {requirePagePermission} from "@/server/auth";
import {findJourney} from "@/server/journeys";
import {AccountFrame} from "@/components/account-frame";
import {JourneyPreview,PreviewContent} from "@/components/journeys/journey-preview";
export default async function PreviewPage({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{embed?:string;view?:string}>}){
 const account=await requirePagePermission("events:read"),{id}=await params,query=await searchParams;
 let event;try{event=findJourney(id);}catch{notFound();}
 if(query.embed==="1")return <PreviewContent event={event} view={query.view||"detail"}/>;
 return <AccountFrame account={account} title="Pré-visualização da jornada"><Link className="text-link" href={`/admin/jornadas/${id}/editar`}>Voltar à edição</Link><JourneyPreview event={event}/></AccountFrame>;
}
