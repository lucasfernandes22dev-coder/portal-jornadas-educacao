import {z} from "zod";
import {currentAccount,apiError,checkOrigin,noStore} from "@/server/auth";
import {requirePermission} from "@/server/store";
import {uploadArtwork} from "@/server/journey-assets";
import {readArtworkUpload} from "@/server/artwork-upload";
import {presenterPhotoSlot} from "@/lib/journeys/presenters";
export const runtime="nodejs";
export async function POST(request:Request,{params}:{params:Promise<{id:string;presenterId:string}>}){
 try{
  const actor=requirePermission(await currentAccount(),"events:identity");checkOrigin(request);
  const {id,presenterId}=await params;z.string().min(1).max(100).parse(id);z.string().max(100).regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/).parse(presenterId);
  const {file,revision}=await readArtworkUpload(request);
  return Response.json(await uploadArtwork(actor,id,presenterPhotoSlot(presenterId),file,revision,async()=>requirePermission(await currentAccount(),"events:identity"),true),{headers:noStore});
 }catch(error){return apiError(error);}
}
