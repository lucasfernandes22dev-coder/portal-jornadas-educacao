import {z} from "zod";
import {AccessError} from "./store";
/** Limite também no stream: Content-Length não é uma garantia do cliente. */
export async function readArtworkUpload(request:Request){
 if(Number(request.headers.get("content-length")||0)>5_500_000)throw new AccessError("Arquivo muito grande.",413);
 const reader=request.body?.getReader();if(!reader)throw new AccessError("Envie uma imagem.");
 const chunks:Uint8Array[]=[];let length=0;
 for(;;){const chunk=await reader.read();if(chunk.done)break;length+=chunk.value.length;if(length>5_500_000){await reader.cancel();throw new AccessError("Arquivo muito grande.",413);}chunks.push(chunk.value);}
 const form=await new Response(Buffer.concat(chunks),{headers:{"Content-Type":request.headers.get("content-type")||""}}).formData(),file=form.get("file");
 const revision=z.coerce.number().int().min(0).parse(z.string().min(1).parse(form.get("revision")));
 if(!(file instanceof File))throw new AccessError("Selecione uma imagem.");
 return {file,revision,staged:form.get("staged")==="1"};
}
