import {randomUUID} from "node:crypto";
import {mkdir,writeFile,unlink,readFile,realpath} from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type {AccountView} from "@/lib/account-types";
import type {ArtSlot,UploadSlot} from "@/lib/journeys/types";
import type {PortalEvent} from "@/lib/types";
import {isPhotoSlot,photoSpec} from "@/lib/journeys/presenters";
import {artSpecs,imageLimits} from "@/lib/journeys/identity";
import {publicationOf,revisionOf,settingsFor} from "@/lib/journeys/model";
import {can} from "@/lib/permissions";
import {AccessError,audit,db,portalState,transaction,hasOwnJourneyHistory} from "./store";
import {journeyActor} from "./journeys";
type Asset={id:string;eventId:string;slot:UploadSlot;storageKey:string;mime:string;width:number;height:number;bytes:number};
function inside(root:string,file:string){const relative=path.relative(root,file);return !relative.startsWith("..")&&!path.isAbsolute(relative);}
export async function assetRoot(){
  // Resolução em execução: não deixar o empacotador enumerar todos os dados do diretório de trabalho.
  const workingDirectory=Reflect.apply(process.cwd,process,[]) as string;
  const workspace=await realpath(/* turbopackIgnore: true */ workingDirectory);
  const configured=path.resolve(/* turbopackIgnore: true */ process.env.PORTAL_UPLOADS_PATH||".local/jornadas-artes");
  // Dentro do projeto somente .local; public/ e fontes nunca recebem uploads.
  const local=path.join(workspace,".local");
  if(inside(workspace,configured)&&!inside(local,configured))throw new AccessError("Use .local/ ou um diretório privado externo para armazenar artes.",500);
  await mkdir(configured,{recursive:true});const root=await realpath(/* turbopackIgnore: true */ configured);
  if(inside(workspace,root)&&!inside(local,root))throw new AccessError("Diretório de artes não autorizado.",500);
  return root;
}
export async function decodeArtwork(file:File,slot:UploadSlot){
  const spec=isPhotoSlot(slot)?photoSpec:artSpecs[slot as ArtSlot];
  if(!spec)throw new AccessError("Tipo de arte inválido.");
  if(!file.size||file.size>imageLimits.bytes)throw new AccessError("Use uma imagem de até 5 MB.",413);
  const input=Buffer.from(await file.arrayBuffer());
  const format=input.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))?"png":input[0]===255&&input[1]===216&&input[2]===255?"jpeg":input.subarray(0,4).toString()==="RIFF"&&input.subarray(8,12).toString()==="WEBP"?"webp":null;
  const extension=file.name.toLowerCase().match(/\.(png|jpe?g|webp)$/)?.[1];
  if(!format||!extension||(extension==="jpg"?"jpeg":extension)!==format||file.type!==`image/${format}`)throw new AccessError("Envie JPG, PNG ou WebP com formato e conteúdo correspondentes.",415);
  try{
    const image=sharp(input,{limitInputPixels:imageLimits.pixels,failOn:"warning",autoOrient:true});
    const metadata=await image.metadata();
    if((metadata.pages||1)!==1)throw new AccessError("Imagens animadas ou com várias páginas não são aceitas.");
    const {data,info}=await image.webp({quality:90,effort:4}).toBuffer({resolveWithObject:true});
    if(info.width<spec.minWidth||info.height<spec.minHeight||info.width>imageLimits.dimension||info.height>imageLimits.dimension)throw new AccessError(`Dimensões inválidas: mínimo ${spec.minWidth} × ${spec.minHeight} e máximo 6000 × 6000 px.`);
    if(data.length>imageLimits.bytes)throw new AccessError("A imagem normalizada excede 5 MB.",413);
    return {data,width:info.width,height:info.height,mime:"image/webp"};
  }catch(error){if(error instanceof AccessError)throw error;throw new AccessError("Não foi possível decodificar a imagem com segurança. Confira o arquivo e suas dimensões.");}
}
export async function uploadArtwork(actor:AccountView,eventId:string,slot:UploadSlot,file:File,expectedRevision:number,reauthorize:()=>Promise<AccountView>,staged=false){
  journeyActor(actor,"events:identity");
  if(isPhotoSlot(slot)&&!staged)throw new AccessError("Prepare a fotografia e salve o palestrante para aplicá-la.");
  const old=portalState().events.find((event)=>event.id===eventId);
  if(!old)throw new AccessError("Jornada não encontrada.",404);
  if(revisionOf(old)!==expectedRevision)throw new AccessError("A edição mudou. Recarregue antes de enviar a arte.",409);
  const normalized=await decodeArtwork(file,slot),root=await assetRoot(),storageKey=`${randomUUID()}.webp`,filePath=path.join(root,storageKey);
  await writeFile(filePath,normalized.data,{flag:"wx"});
  try{
    const current=await reauthorize();if(current.id!==actor.id||current.role!==actor.role)throw new AccessError("A sessão mudou. Entre novamente.",401);
    return transaction(()=>{
      journeyActor(current,"events:identity");
      const state=portalState(),event=state.events.find((item)=>item.id===eventId);
      if(!event||revisionOf(event)!==expectedRevision)throw new AccessError("A edição mudou. Recarregue antes de enviar a arte.",409);
      if(Number(db().prepare("SELECT count(*) AS n FROM journey_assets WHERE eventId=?").get(eventId)?.n)>=imageLimits.assetsPerEdition)throw new AccessError("Limite de 120 arquivos por edição atingido. Solicite manutenção do armazenamento.",413);
      if(Number(db().prepare("SELECT COALESCE(sum(bytes),0) AS n FROM journey_assets").get()?.n)+normalized.data.length>imageLimits.totalBytes)throw new AccessError("Limite local de armazenamento de artes atingido.",413);
      const id=randomUUID();
      db().prepare("INSERT INTO journey_assets VALUES(?,?,?,?,?,?,?,?,?,?)").run(id,eventId,slot,storageKey,normalized.mime,normalized.width,normalized.height,normalized.data.length,current.id,new Date().toISOString());
      event.journey=settingsFor(event);
      if(!staged){event.journey.revision=revisionOf(event)+1;event.journey.identity.arts[slot as ArtSlot]=id;db().prepare("UPDATE portal SET data=? WHERE id=1").run(JSON.stringify(state));}
      audit(current.id,staged?"jornada_arte_preparada":"jornada_arte_enviada",eventId,slot);
      return {event,asset:{id,width:normalized.width,height:normalized.height,bytes:normalized.data.length,mime:normalized.mime}};
    });
  }catch(error){await unlink(filePath).catch(()=>{});throw error;}
}
/** Consulta uma edição dentro do documento no próprio SQLite, sem interpretar todas as inscrições em JS. */
function eventById(eventId:string){
  const row=db().prepare("SELECT value FROM portal,json_each(portal.data,'$.events') WHERE portal.id=1 AND json_extract(value,'$.id')=? LIMIT 1").get(eventId);
  return row?JSON.parse(String(row.value)) as PortalEvent:undefined;
}
function hasActiveRegistration(eventId:string,personId:string){
  return !!db().prepare("SELECT 1 FROM portal,json_each(portal.data,'$.registrations') WHERE portal.id=1 AND json_extract(value,'$.eventId')=? AND json_extract(value,'$.participantId')=? AND json_extract(value,'$.status')='inscrito' LIMIT 1").get(eventId,personId);
}
/** cacheable: arte referenciada de edição publicada, que qualquer visitante já pode ver. */
export async function authorizedArtwork(account:AccountView|null,eventId:string,id:string,width?:320|640|960):Promise<{data:Buffer;mime:string;cacheable:boolean}>{
  const event=eventById(eventId);
  if(!event)throw new AccessError("Arte indisponível.",404);
  const referenced=Object.values(event.journey?.identity.arts||{}).includes(id)||!!event.journey?.presenters.some(p=>p.photoId===id);
  const staff=account&&!account.mustChange&&account.status==="ativo"&&can(account.role,"events:read");
  const history=account?.role==="participante"&&!account.mustChange&&publicationOf(event)==="archived"&&(hasActiveRegistration(eventId,account.personId)||hasOwnJourneyHistory(account,eventId));
  if(!staff&&(!referenced||(publicationOf(event)!=="published"&&!history)))throw new AccessError("Arte indisponível.",404);
  const cacheable=referenced&&publicationOf(event)==="published";
  return {...await readArtwork(eventId,id,width),cacheable};
}
async function readArtwork(eventId:string,id:string,width?:320|640|960){
  const asset=db().prepare("SELECT * FROM journey_assets WHERE id=? AND eventId=?").get(id,eventId) as Asset|undefined;
  if(!asset||!/^[a-f0-9-]{36}\.webp$/i.test(asset.storageKey))throw new AccessError("Arte indisponível.",404);
  try{
    const root=await assetRoot(),file=await realpath(/* turbopackIgnore: true */ path.join(root,asset.storageKey));if(!inside(root,file))throw new Error("caminho");
    if(width){
      const cache=path.join(root,"miniaturas");await mkdir(cache,{recursive:true});const cacheRoot=await realpath(/* turbopackIgnore: true */ cache);if(!inside(root,cacheRoot))throw new Error("caminho");
      const thumbnail=path.join(cacheRoot,asset.storageKey.replace(".webp",`-${width}.webp`));
      try{const safe=await realpath(/* turbopackIgnore: true */ thumbnail);if(!inside(root,safe))throw new Error("caminho");return {data:await readFile(/* turbopackIgnore: true */ safe),mime:"image/webp"};}catch(error){if((error as NodeJS.ErrnoException).code!=="ENOENT")throw error;}
      const source=await readFile(/* turbopackIgnore: true */ file);if(source.length!==asset.bytes)throw new Error("tamanho");
      const data=await sharp(source,{limitInputPixels:imageLimits.pixels}).resize({width,height:width,withoutEnlargement:true,fit:"inside"}).webp({quality:80,effort:3}).toBuffer();
      await writeFile(thumbnail,data,{flag:"wx"}).catch(error=>{if((error as NodeJS.ErrnoException).code!=="EEXIST")throw error;});return {data,mime:"image/webp"};
    }
    const data=await readFile(/* turbopackIgnore: true */ file);if(data.length!==asset.bytes)throw new Error("tamanho");return {data,mime:asset.mime};
  }catch{throw new AccessError("Arte indisponível.",404);}
}
