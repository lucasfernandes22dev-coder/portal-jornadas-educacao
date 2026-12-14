import type {AccountView,ProfessionalLink} from "../account-types";
import type {PortalEvent} from "../types";

export const institutionalFields = {
  name:"Nome completo", cpf:"CPF", email:"E-mail", inep:"Código INEP", school:"Escola",
  gre:"GRE", city:"Município", enrollment:"Matrícula funcional", function:"Função",
  curricular:"Componente curricular", phone:"Telefone", academic:"Formação acadêmica",
  representative:"Representação escolar", nationality:"Nacionalidade", gender:"Gênero",
} as const;
export type InstitutionalField=keyof typeof institutionalFields;
export type FieldRule={visible:boolean;required:boolean};
export const questionTypes={short:"Texto curto",long:"Texto longo",number:"Número",single:"Múltipla escolha",checkbox:"Caixas de seleção",boolean:"Sim ou Não"} as const;
export type QuestionType=keyof typeof questionTypes;
export type AnswerValue=string|number|boolean|string[];
export type RegistrationQuestion={id:string;title:string;instruction:string;type:QuestionType;required:boolean;active:boolean;options:{id:string;label:string}[]};
export type RegistrationConfig={version:number;fields:Partial<Record<InstitutionalField,FieldRule>>;questions:RegistrationQuestion[];rules:string;instructions:string;confirmation:string};
export type AnswerSnapshot=Omit<RegistrationQuestion,"active">&{value:AnswerValue};
export function answerText(answer:AnswerSnapshot):string {
 const label=(id:string)=>answer.options.find(option=>option.id===id)?.label||id;
 return typeof answer.value==="boolean"?answer.value?"Sim":"Não":Array.isArray(answer.value)?answer.value.map(label).join(", "):answer.type==="single"?label(String(answer.value)):String(answer.value);
}

export function defaultRegistrationConfig():RegistrationConfig {
  return {version:0,fields:Object.fromEntries(Object.keys(institutionalFields).map(key=>[key,{visible:!["nationality","gender"].includes(key),required:["name","cpf","email"].includes(key)}])),questions:[],rules:"",instructions:"",confirmation:""};
}
export function registrationConfigFor(event:PortalEvent):RegistrationConfig {
  const defaults=defaultRegistrationConfig(),stored=event.journey?.registration;
  return stored?{...stored,fields:{...defaults.fields,...stored.fields}}:defaults;
}
export function institutionalValues(account:AccountView,link?:ProfessionalLink):Record<InstitutionalField,string>{
 return {name:account.name,cpf:account.cpf,email:account.email,phone:account.phone,academic:account.academic,nationality:account.nationality,gender:account.gender,inep:link?.inep||"",school:link?.school||"",gre:link?.gre||"",city:link?.city||"",enrollment:link?.enrollment||"",function:link?.function||"",curricular:link?.curricular||"",representative:link?.representative||""};
}
export function configError(config:RegistrationConfig,complete=false):string {
 for(const rule of Object.values(config.fields))if(rule?.required&&!rule.visible)return "Uma informação exigida também precisa estar visível no formulário.";
 if(new Set(config.questions.map(q=>q.id)).size!==config.questions.length)return "As perguntas precisam ter identificadores distintos.";
 for(const q of config.questions){
  if(new Set(q.options.map(o=>o.id)).size!==q.options.length)return "As alternativas precisam ter identificadores distintos.";
  if(!complete||!q.active)continue;
  if(!q.title.trim())return "Informe o título de cada pergunta ativa antes de publicar.";
  if(["single","checkbox"].includes(q.type)&&(q.options.length<2||q.options.some(o=>!o.label.trim())))return "Perguntas de escolha precisam de pelo menos duas alternativas preenchidas.";
 }
 return "";
}
export function missingInstitutional(config:RegistrationConfig,values:Record<InstitutionalField,string>):string {
 const missing=(Object.keys(institutionalFields) as InstitutionalField[]).filter(key=>config.fields[key]?.required&&!values[key]?.trim());
 return missing.length?`Seu cadastro institucional não informa ${missing.map(key=>institutionalFields[key]).join(", ")}, exigido nesta jornada. Entre em contato com o suporte para regularização administrativa.`:"";
}
export function validateAnswers(config:RegistrationConfig,values:Record<string,AnswerValue>):{error:string;answers:AnswerSnapshot[]}{
 const questions=config.questions.filter(q=>q.active),answers:AnswerSnapshot[]=[];
 if(Object.keys(values).some(id=>!questions.some(q=>q.id===id)))return {error:"O formulário de inscrição mudou. Recarregue antes de responder.",answers};
 for(const q of questions){
  const value=Object.hasOwn(values,q.id)?values[q.id]:undefined;const absent=value===undefined||value===""||(Array.isArray(value)&&!value.length)||(typeof value==="string"&&!value.trim());
  if(absent){if(q.required)return {error:`Responda à pergunta: ${q.title}.`,answers};continue;}
  const valid=q.type==="short"?typeof value==="string"&&value.length<=200:q.type==="long"?typeof value==="string"&&value.length<=4000:q.type==="number"?typeof value==="number"&&Number.isFinite(value)&&Math.abs(value)<=1e12:q.type==="boolean"?typeof value==="boolean":q.type==="single"?typeof value==="string"&&q.options.some(o=>o.id===value):Array.isArray(value)&&new Set(value).size===value.length&&value.every(id=>q.options.some(o=>o.id===id));
  if(!valid)return {error:`Confira a resposta da pergunta: ${q.title}.`,answers};
  const {active:_active,...snapshot}=q;void _active;answers.push({...structuredClone(snapshot),value:structuredClone(value)});
 }
 return {error:"",answers};
}
