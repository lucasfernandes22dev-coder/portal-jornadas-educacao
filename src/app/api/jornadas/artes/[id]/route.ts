import {currentAccount,apiError} from "@/server/auth";
import {authorizedArtwork} from "@/server/journey-assets";
import {AccessError} from "@/server/store";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request:Request,{params}:{params:Promise<{id:string}>}){
 try{const {id}=await params,eventId=new URL(request.url).searchParams.get("edicao")||"";
  if(id.length>100||eventId.length>100||!id||!eventId)throw new AccessError("Arte indisponível.",404);
  const query=new URL(request.url).searchParams.get("w");if(query&&!['320','640','960'].includes(query))throw new AccessError("Tamanho de miniatura inválido.");
  const result=await authorizedArtwork(await currentAccount(false),eventId,id,query?Number(query) as 320|640|960:undefined);
  // IDs de arte são imutáveis (novo envio = novo ID): edições publicadas podem ficar no cache do navegador.
  // Rascunhos, arquivadas e artes não referenciadas continuam sem cache.
  return new Response(new Uint8Array(result.data),{headers:{"Content-Type":result.mime,"Cache-Control":result.cacheable?"private, max-age=86400, immutable":"no-store","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'; sandbox"}});
 }catch(error){return apiError(error);}
}
