import {z} from "zod";
import {currentAccount,apiError,checkOrigin,noStore} from "@/server/auth";
import {requirePermission} from "@/server/store";
import {uploadArtwork} from "@/server/journey-assets";
import {readArtworkUpload} from "@/server/artwork-upload";
export const runtime="nodejs";
export async function POST(request:Request,{params}:{params:Promise<{id:string;slot:string}>}){
  try{const actor=requirePermission(await currentAccount(),"events:identity");checkOrigin(request);
    const {id,slot}=await params;z.string().max(100).parse(id);const field=z.enum(["banner","cover","seal","poster","background","icon"]).parse(slot);
    const {file,revision,staged}=await readArtworkUpload(request);
    return Response.json(await uploadArtwork(actor,id,field,file,revision,async()=>requirePermission(await currentAccount(),"events:identity"),staged),{headers:noStore});
  }catch(error){return apiError(error);}
}
