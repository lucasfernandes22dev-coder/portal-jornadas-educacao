import {test,before,after} from "node:test";
import assert from "node:assert/strict";
import {db,ready,accountView,portalState,mutatePortal,visibleState} from "../src/server/store";
import {createJourney,saveJourney,journeyAction,findJourney} from "../src/server/journeys";
import {journeySummaries} from "../src/server/journey-summaries";
import {defaultRegistrationConfig,registrationConfigFor,validateAnswers,configError,type RegistrationQuestion} from "../src/lib/journeys/registration-config";
process.env.PORTAL_DB_PATH=`.local/refino-unit-${process.pid}.sqlite`;process.env.PORTAL_TEST_MODE="1";
const admin=()=>accountView("conta-admin-demo","admin")!;
const participant=()=>accountView("conta-participante-demo","participante")!;
before(async()=>{await ready();db().prepare("UPDATE accounts SET mustChange=0 WHERE id='conta-participante-demo'").run();});after(()=>db().close());
function edition(){const draft=createJourney(admin(),"paz",{title:"Edição Sintética de Inscrições",year:2030});const base=portalState().events[0];return saveJourney(admin(),{...base,id:draft.id,date:"2030-12-15",registrationStart:"2020-01-01",registrationEnd:"2030-12-14",journey:{...draft.journey!,endDate:"2030-12-15"}},draft.journey!.revision);}
const questions:RegistrationQuestion[]=["short","long","number","single","checkbox","boolean"].map((type,index)=>({id:`q-${index}`,title:`Pergunta sintética ${index}`,instruction:"Instrução sintética",type:type as RegistrationQuestion["type"],required:true,active:true,options:[{id:"a",label:"Alternativa A"},{id:"b",label:"Alternativa B"}]}));
const values={"q-0":"Resposta curta", "q-1":"Resposta longa", "q-2":0, "q-3":"a", "q-4":["a","b"], "q-5":false};
test("campos e perguntas validam tipos, alternativas, obrigatoriedade e ausência sem inventar respostas",()=>{
 const cfg={...defaultRegistrationConfig(),questions};assert.equal(configError(cfg,true),"");assert.equal(validateAnswers(cfg,values).error,"");assert.equal(validateAnswers(cfg,values).answers.at(-1)?.value,false);
 for(const invalid of [{...values,"q-0":"x".repeat(201)},{...values,"q-2":"1"},{...values,"q-3":"inexistente"},{...values,"q-4":["a","a"]},{...values,"q-5":"não"}])assert.ok(validateAnswers(cfg,invalid).error);
 assert.match(validateAnswers(cfg,{}).error,/Responda/);assert.match(validateAnswers(cfg,{...values,extra:"x"}).error,/mudou/);
 const empty=defaultRegistrationConfig();assert.deepEqual(validateAnswers(empty,{}).answers,[]);empty.fields.phone={visible:false,required:true};assert.match(configError(empty),/visível/);
});
test("respostas pertencem à inscrição, versionam enunciados e não vazam na ocupação pública",()=>{
 let event=edition();event.journey!.registration={...defaultRegistrationConfig(),questions};event=saveJourney(admin(),event,event.journey!.revision,"registration");assert.equal(event.journey!.registration!.version,1);
 event=journeyAction(admin(),event.id,"publish",event.journey!.revision).event!;
 const person=participant(),base={id:"resposta-sintetica",participantId:person.personId,eventId:event.id,professionalLinkId:person.links[0].id,activityIds:[],status:"inscrito" as const,gre:"",city:"",school:"",academic:"",representative:"",gender:"",nationality:"",answerValues:values,formVersion:1};
 assert.throws(()=>mutatePortal(person,{type:"register",registration:{...base,formVersion:0}}),/mudou/);
 assert.throws(()=>mutatePortal(person,{type:"register",registration:{...base,answerValues:{}}}),/Responda/);
 const accountBefore=JSON.stringify(participant());mutatePortal(person,{type:"register",registration:base});const saved=portalState().registrations.find(r=>r.id===base.id)!;
 assert.equal(saved.answerValues,undefined);assert.equal(saved.answers?.length,6);assert.equal(saved.answers?.[0].title,questions[0].title);assert.equal(saved.formVersion,1);assert.equal(JSON.stringify(participant()),accountBefore);
 assert.ok(!JSON.stringify(visibleState(null)).includes("Resposta curta"));assert.equal(visibleState(person).registrations.find(r=>r.id===base.id)?.answers?.[0].value,"Resposta curta");
 event=findJourney(event.id);event.journey!.registration!.questions[0].title="Enunciado revisado";event.journey!.registration!.questions[0].active=false;event=saveJourney(admin(),event,event.journey!.revision,"registration");assert.equal(event.journey!.registration!.version,2);
 assert.deepEqual(portalState().registrations.find(r=>r.id===base.id),saved);
 const copy=journeyAction(admin(),event.id,"duplicate",event.journey!.revision).event!;assert.notEqual(copy.journey!.registration!.questions[0].id,event.journey!.registration!.questions[0].id);assert.equal(portalState().registrations.filter(r=>r.eventId===copy.id).length,0);
 assert.throws(()=>journeyAction(admin(),event.id,"unpublish",event.journey!.revision),/Arquivar/);
});
test("edição pública preserva configuração e a janela de inscrição preserva a apresentação",()=>{
 let event=edition();event.journey!.registration={...defaultRegistrationConfig(),instructions:"Orientação original"};event=saveJourney(admin(),event,event.journey!.revision,"registration");
 const changed=structuredClone(event);changed.title="Título público revisado";changed.capacity=999;changed.journey!.registration!.instructions="Mudança fora do escopo";
 event=saveJourney(admin(),changed,event.journey!.revision,"event");assert.equal(event.title,changed.title);assert.notEqual(event.capacity,999);assert.equal(registrationConfigFor(event).instructions,"Orientação original");
 const form=structuredClone(event);form.title="Título fora do escopo";form.capacity=55;event=saveJourney(admin(),form,event.journey!.revision,"registration");assert.equal(event.capacity,55);assert.equal(event.title,changed.title);
});
test("informação institucional ausente e exigida orienta regularização; resumo usa dados armazenados",()=>{
 let event=edition();event.journey!.registration=defaultRegistrationConfig();event.journey!.registration!.fields.inep={visible:true,required:true};event=saveJourney(admin(),event,event.journey!.revision,"registration");event=journeyAction(admin(),event.id,"publish",event.journey!.revision).event!;
 const person=participant();assert.equal(person.links[0].inep,"");const registration={...portalState().registrations[0],id:"ausente",eventId:event.id,participantId:person.personId,professionalLinkId:person.links[0].id,activityIds:[],formVersion:1};
 assert.throws(()=>mutatePortal(person,{type:"register",registration}),/regularização administrativa/);
 const summaries=journeySummaries(admin());const summary=summaries.find(e=>e.id===event.id)!;assert.equal(summary.activeRegistrations,0);assert.equal(summary.capacity,event.capacity);assert.ok(!("activities" in summary));assert.ok(!("registration" in summary));assert.ok(!("registrations" in summary));assert.ok(JSON.stringify(summaries).length<JSON.stringify(portalState()).length);
 const count=portalState().events.length;assert.throws(()=>createJourney(admin(),"paz",{title:"",year:2030}));assert.equal(portalState().events.length,count);
});
