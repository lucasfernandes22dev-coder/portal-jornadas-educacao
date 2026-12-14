import type {Presenter,PhotoSlot} from "./types";
export const photoSpec={label:"Fotografia do palestrante",purpose:"Retrato individual nos cartões de palestrantes",width:800,height:1000,minWidth:160,minHeight:200};
export const presenterPhotoSlot=(id:string):PhotoSlot=>`presenter:${id}`;
export const isPhotoSlot=(slot:string)=>/^presenter:[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(slot);
export function presenterPhotoUrl(eventId:string,presenter:Presenter,width:320|640|960=640){return presenter.photoId?`/api/jornadas/artes/${encodeURIComponent(presenter.photoId)}?edicao=${encodeURIComponent(eventId)}&w=${width}`:undefined;}
export function presentersError(presenters:Presenter[]){
 if(new Set(presenters.map(p=>p.id)).size!==presenters.length)return "Os palestrantes precisam de identificadores distintos.";
 for(const [index,p]of presenters.entries()){
  if(!p.name.trim()||!p.role?.trim())return `Preencha nome completo e função ou cargo do palestrante ${index+1}, ou remova a entrada vazia.`;
  if(p.name.length>200||(p.role?.length||0)>200||(p.institution?.length||0)>200||p.biography.length>20000)return `Revise o tamanho dos textos do palestrante ${index+1}.`;
 }
 return "";
}
