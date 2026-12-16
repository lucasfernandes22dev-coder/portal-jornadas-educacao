import {test,before,after} from "node:test";
import assert from "node:assert/strict";
import {DatabaseSync} from "node:sqlite";
import {db,ready,accountView,portalState,visibleState,mutatePortal} from "../src/server/store";
import {createJourney,saveJourney,findJourney,journeyAction} from "../src/server/journeys";
import {manageCollaborator} from "../src/server/collaborators";
import {publicationOf} from "../src/lib/journeys/model";
import {can,staffNavigation} from "../src/lib/permissions";
import sharp from "sharp";
import {decodeArtwork,uploadArtwork,authorizedArtwork} from "../src/server/journey-assets";
import {contrast,readableOn} from "../src/lib/journeys/identity";
import {publicationError,associationError} from "../src/lib/journeys/validation";
import {eventStatus,seats,registrationError} from "../src/lib/domain";
import {migrateJourneyAssets} from "../src/server/account-migrations";
import {presenterPhotoSlot} from "../src/lib/journeys/presenters";
import {eventEditorIssue} from "../src/lib/journeys/event-editor-validation";
process.env.PORTAL_DB_PATH=`.local/v14-unit-${process.pid}.sqlite`;process.env.PORTAL_TEST_MODE="1";
process.env.PORTAL_UPLOADS_PATH=`.local/v14-artes-${process.pid}`;
const admin=()=>accountView("conta-admin-demo","admin")!;
let supervisorId:string;
before(async()=>{await ready();const created=await manageCollaborator(admin(),{action:"create",collaborator:{name:"Supervisor Sintético",cpf:"00000000411",email:"supervisor@example.com",role:"supervisor"}},async()=>admin());supervisorId=created.collaborator!.id;db().prepare("UPDATE accounts SET mustChange=0 WHERE id=?").run(supervisorId);});
after(()=>db().close());
test("V1.4.1: administrador e supervisor criam rascunhos; participante e formações inexistentes são recusados",()=>{
 assert.equal(can("supervisor","events:create"),true);assert.equal(can("supervisor","events:delete"),false);
 assert.equal(staffNavigation("supervisor")[0].href,"/admin/jornadas");
 const original=portalState();
 for(const actor of [admin(),accountView(supervisorId,"supervisor")!]){
  const draft=createJourney(actor,"paz");assert.equal(publicationOf(draft),"draft");assert.equal(draft.capacity,0);assert.equal(draft.date,"");
  assert.ok(!visibleState(null).events.some((event)=>event.id===draft.id));
  const saved=saveJourney(actor,{...draft,title:"Edição Sintética Incompleta"},draft.journey!.revision);
  assert.equal(findJourney(saved.id).title,saved.title);assert.throws(()=>saveJourney(actor,saved,draft.journey!.revision),/outra sessão/);
 }
 assert.throws(()=>createJourney(accountView("conta-participante-demo")!,"paz"));
 assert.throws(()=>createJourney(admin(),"inexistente" as never));
 const current=portalState();assert.deepEqual(current.events.filter((event)=>original.events.some((old)=>old.id===event.id)),original.events);assert.deepEqual(current.registrations,original.registrations);
 const second=new DatabaseSync(process.env.PORTAL_DB_PATH!,{readOnly:true});assert.equal(JSON.parse(String(second.prepare("SELECT data FROM portal WHERE id=1").get()?.data)).events.length,current.events.length);second.close();
});
test("V1.4.4: publicação, arquivo, duplicação e exclusão preservam associações e artes",async()=>{
 const supervisor=accountView(supervisorId,"supervisor")!;
 const incomplete=createJourney(supervisor,"paz");assert.throws(()=>journeyAction(supervisor,incomplete.id,"publish",1),/Preencha/);
 let event=findJourney("dialogos-para-a-paz");const before=portalState().registrations;
 event=saveJourney(supervisor,{...event,title:"Edição publicada sintética"},event.journey.revision) as typeof event;
 const png=await sharp({create:{width:800,height:800,channels:4,background:"#7974B5"}}).png().toBuffer();
 event=(await uploadArtwork(supervisor,event.id,"seal",new File([new Uint8Array(png)],"selo.png",{type:"image/png"}),event.journey.revision,async()=>supervisor)).event as typeof event;
 assert.equal((await authorizedArtwork(null,event.id,event.journey.identity.arts.seal!)).mime,"image/webp");
 const copy=journeyAction(supervisor,event.id,"duplicate",event.journey.revision).event!;
 assert.equal(copy.journey!.publication,"draft");assert.notEqual(copy.id,event.id);assert.notEqual(copy.activities[0].id,event.activities[0].id);assert.notEqual(copy.journey!.identity.arts.seal,event.journey.identity.arts.seal);
 assert.equal(portalState().registrations.filter(r=>r.eventId===copy.id).length,0);assert.deepEqual(portalState().registrations,before);
 assert.equal((await authorizedArtwork(supervisor,copy.id,copy.journey!.identity.arts.seal!)).mime,"image/webp");await assert.rejects(authorizedArtwork(null,copy.id,copy.journey!.identity.arts.seal!));
 let published=journeyAction(supervisor,copy.id,"publish",copy.journey!.revision).event!;assert.ok(visibleState(null).events.some(e=>e.id===published.id));
 assert.throws(()=>journeyAction(supervisor,published.id,"delete",published.journey!.revision));
 const archived=journeyAction(supervisor,published.id,"archive",published.journey!.revision).event!;assert.ok(!visibleState(null).events.some(e=>e.id===archived.id));await assert.rejects(authorizedArtwork(null,archived.id,archived.journey!.identity.arts.seal!));
 journeyAction(admin(),archived.id,"delete",archived.journey!.revision);assert.throws(()=>findJourney(archived.id));assert.equal((await authorizedArtwork(null,event.id,event.journey.identity.arts.seal!)).mime,"image/webp");
 const associated=findJourney("educar-para-proteger");mutatePortal(admin(),{type:"cancel",id:"inscricao-demo-1"});
 assert.throws(()=>journeyAction(admin(),associated.id,"delete",associated.journey.revision),/registros históricos/);
 assert.throws(()=>mutatePortal(admin(),{type:"save-event",event}),/Gestão de Formações/);
 const protectedState=portalState();mutatePortal(admin(),{type:"reset"});assert.deepEqual(portalState().registrations,protectedState.registrations);assert.deepEqual(findJourney(event.id),event);
 published=journeyAction(supervisor,incomplete.id,"duplicate",incomplete.journey!.revision).event!;assert.equal(published.journey!.publication,"draft");
 assert.ok(Number(db().prepare("SELECT count(*) AS n FROM audit WHERE action LIKE 'jornada_%'").get()?.n)>10);
});
test("migração V4 aditiva e idempotente preserva as colunas originais",()=>{
 const connection=new DatabaseSync(":memory:");connection.exec("CREATE TABLE accounts(id TEXT PRIMARY KEY); CREATE TABLE participant_history(id TEXT PRIMARY KEY,eventTitle TEXT); INSERT INTO participant_history VALUES('hist','Título original'); PRAGMA user_version=3;");
 const original=connection.prepare("SELECT * FROM participant_history").all();migrateJourneyAssets(connection);migrateJourneyAssets(connection);
 assert.deepEqual(connection.prepare("SELECT id,eventTitle FROM participant_history").all(),original);assert.equal(connection.prepare("SELECT eventId FROM participant_history").get()?.eventId,null);assert.equal(connection.prepare("SELECT count(*) AS n FROM journey_assets").get()?.n,0);assert.equal(connection.prepare("PRAGMA user_version").get()?.user_version,4);connection.close();
});
test("histórico e certificado sem inscrição impedem exclusão, inclusive após renomear a edição",()=>{
 let event=createJourney(admin(),"sustentavel");event.title="Histórico Sintético Independente";event.date="2025-05-10";event=saveJourney(admin(),event,event.journey!.revision);
 db().prepare("INSERT INTO participant_history(id,personId,cpf,themeId,journeyName,eventTitle,eventDate,participation,createdAt) VALUES(?,?,?,?,?,?,?,?,?)").run("v14-historico","participante-demo","00000000000",event.themeId,"Jornada Sintética",event.title,event.date,"confirmada",new Date().toISOString());
 db().prepare("INSERT INTO participant_certificates(id,historyId,storageKey,downloadName,issuedAt,revokedAt) VALUES(?,?,?,?,?,?)").run("v14-metadado","v14-historico","sintetico.pdf","sintetico.pdf",new Date().toISOString(),null);
 assert.throws(()=>journeyAction(admin(),event.id,"delete",event.journey!.revision),/registros históricos/);
 const title=event.title;event.title="Histórico Renomeado";event=saveJourney(admin(),event,event.journey!.revision);
 assert.equal(db().prepare("SELECT eventTitle FROM participant_history WHERE id='v14-historico'").get()?.eventTitle,title);assert.equal(db().prepare("SELECT eventId FROM participant_history WHERE id='v14-historico'").get()?.eventId,event.id);
 assert.throws(()=>journeyAction(admin(),event.id,"delete",event.journey!.revision),/registros históricos/);
 assert.equal(db().prepare("SELECT count(*) AS n FROM participant_certificates WHERE historyId='v14-historico'").get()?.n,1);
});
test("V1.4.3: programação, campos opcionais, elegibilidade e capacidade transacional",()=>{
 let event=createJourney(admin(),"antirracista");
 assert.match(publicationError(event),/nome/);
 event={...event,title:"Edição Sintética",description:"Descrição sintética",date:"2030-12-15",time:"08:00",endTime:"17:00",modality:"Online",registrationStart:"2020-01-01",registrationEnd:"2030-12-14",capacity:1,activities:[{id:"oficina-sintetica",title:"Oficina sintética",kind:"oficina",date:"2030-12-15",time:"09:00",endTime:"10:00",speaker:"",capacity:1,requiresRegistration:true},{id:"abertura-sintetica",title:"Abertura",kind:"abertura",date:"2030-12-15",time:"08:00",endTime:"09:00",speaker:"",capacity:0,requiresRegistration:false}]};
 event.journey!.name="Jornada Sintética";event.journey!.year=2030;event.journey!.endDate=event.date;
 event=saveJourney(admin(),event,event.journey!.revision);assert.equal(publicationError(event),"");
 // Publicação controlada será exercitada na entrega V1.4.4; aqui somente a fixture isolada.
 const state=portalState();event.journey!.publication="published";state.events=state.events.map(e=>e.id===event.id?event:e);db().prepare("UPDATE portal SET data=? WHERE id=1").run(JSON.stringify(state));
 db().prepare("UPDATE accounts SET mustChange=0 WHERE id='conta-participante-demo'").run();
 const person=accountView("conta-participante-demo")!;
 db().prepare("UPDATE links SET enrollment='',gre='',city='',school='',representative='',inep='00000001',function='' WHERE id=?").run(person.links[0].id);
 db().prepare("UPDATE people SET academic='',phone='' WHERE id=?").run(person.personId);
 const participant=accountView(person.id)!;
 const registration={id:"v14-inscricao",eventId:event.id,participantId:person.personId,professionalLinkId:person.links[0].id,activityIds:["oficina-sintetica"],status:"inscrito" as const,gre:"forjado",city:"forjado",school:"forjado",academic:"forjado",representative:"",nationality:"",gender:""};
 assert.equal(eventStatus(event,[]),"Inscrições abertas");
 assert.equal(eventStatus(event,[],new Date("2019-12-31T23:00:00-03:00")),"Em breve");
 assert.equal(eventStatus(event,[],new Date("2020-01-01T00:00:00-03:00")),"Inscrições abertas");
 assert.equal(eventStatus(event,[],new Date("2030-12-14T23:59:00-03:00")),"Inscrições encerradas");
 assert.match(registrationError(event,{...registration,activityIds:["abertura-sintetica"]},[]),/não recebe/);
 mutatePortal(participant,{type:"register",registration});const stored=portalState().registrations.find(r=>r.id===registration.id)!;
 assert.equal(stored.academic,"");assert.equal(stored.gre,"");assert.equal(stored.inep,"00000001");assert.equal(seats(event,[stored]),0);
 assert.throws(()=>mutatePortal(participant,{type:"register",registration:{...registration,id:"duplicada"}}));
 assert.match(associationError({...event,capacity:0},[stored],event),/capacidade/);
 assert.match(associationError({...event,activities:[]},[stored],event),/histórico/);
 mutatePortal(participant,{type:"cancel",id:stored.id});assert.equal(seats(event,portalState().registrations),1);
 mutatePortal(participant,{type:"register",registration:{...registration,id:"v14-reinscricao"}});
 assert.equal(portalState().registrations.filter(r=>r.eventId===event.id).length,2);
 mutatePortal(participant,{type:"cancel",id:"v14-reinscricao"});
 event=findJourney(event.id);event.journey!.restrictions.functions=["Docente Sintético"];
 event=saveJourney(admin(),event,event.journey!.revision);
 assert.throws(()=>mutatePortal(participant,{type:"register",registration:{...registration,id:"v14-inelegivel",function:"Docente Sintético"}}),/elegível/);
});
test("V1.4.2: artes validadas, privadas, persistentes e independentes por edição",async()=>{
 const event=createJourney(admin(),"mulher"),other=createJourney(admin(),"mulher");
 const png=await sharp({create:{width:800,height:800,channels:4,background:"#EE8AE5"}}).png().toBuffer();
 const file=new File([new Uint8Array(png)],"selo.png",{type:"image/png"});
 assert.equal((await decodeArtwork(file,"seal")).width,800);
 await assert.rejects(decodeArtwork(new File(["<svg/>"],"falso.png",{type:"image/png"}),"seal"));
 await assert.rejects(decodeArtwork(new File([new Uint8Array(png)],"falso.jpg",{type:"image/jpeg"}),"seal"));
 const small=await sharp({create:{width:10,height:10,channels:3,background:"white"}}).png().toBuffer();
 await assert.rejects(decodeArtwork(new File([new Uint8Array(small)],"pequena.png",{type:"image/png"}),"seal"));
 await assert.rejects(decodeArtwork(new File([new Uint8Array(5*1024*1024+1)],"grande.png",{type:"image/png"}),"seal"));
 const result=await uploadArtwork(admin(),event.id,"seal",file,event.journey!.revision,async()=>admin());
 assert.equal(result.event.journey!.identity.arts.seal,result.asset.id);
 assert.equal((await authorizedArtwork(admin(),event.id,result.asset.id)).mime,"image/webp");
 await assert.rejects(authorizedArtwork(null,event.id,result.asset.id));
 const forged=structuredClone(other);forged.journey!.identity.arts.seal=result.asset.id;
 assert.throws(()=>saveJourney(admin(),forged,other.journey!.revision),/não autorizada/);
 result.event.journey!.identity.palette.primary="#FFAA11";
 const saved=saveJourney(admin(),result.event,result.event.journey!.revision);
 assert.notEqual(saved.journey!.identity.palette.primary,findJourney(other.id).journey.identity.palette.primary);
 delete saved.journey!.identity.arts.seal;const restored=saveJourney(admin(),saved,saved.journey!.revision);
 assert.equal(restored.journey!.identity.arts.seal,undefined);await assert.rejects(authorizedArtwork(null,event.id,result.asset.id));assert.equal((await authorizedArtwork(admin(),event.id,result.asset.id)).mime,"image/webp");
 for(const color of ["#FFFFFF","#000000","#777777","#EE8AE5","#533A91"])assert.ok(contrast(color,readableOn(color))>=4.5);
});
test("artes preparadas não alteram a edição; miniaturas persistentes mantêm a mesma autorização",async()=>{
 let event=findJourney("praticas-antirracistas");const before=structuredClone(event);
 const input=await sharp({create:{width:1200,height:675,channels:3,background:"#EE8662"}}).png().toBuffer();
 const prepared=await uploadArtwork(admin(),event.id,"cover",new File([new Uint8Array(input)],"capa.png",{type:"image/png"}),event.journey.revision,async()=>admin(),true);
 assert.deepEqual(findJourney(event.id),before);await assert.rejects(authorizedArtwork(null,event.id,prepared.asset.id,640));
 const thumbnail=await authorizedArtwork(admin(),event.id,prepared.asset.id,640);assert.ok((await sharp(thumbnail.data).metadata()).width!<=640);
 const cached=await authorizedArtwork(admin(),event.id,prepared.asset.id,640);assert.deepEqual(cached.data,thumbnail.data);
 const portrait=await sharp({create:{width:320,height:2000,channels:3,background:"#EE8662"}}).png().toBuffer();
 const tall=await uploadArtwork(admin(),event.id,"cover",new File([new Uint8Array(portrait)],"vertical.png",{type:"image/png"}),event.journey.revision,async()=>admin(),true);
 const dimensions=await sharp((await authorizedArtwork(admin(),event.id,tall.asset.id,640)).data).metadata();assert.ok(dimensions.width!<=640&&dimensions.height!<=640,"A miniatura limita os dois eixos sem cortar a arte vertical.");
 event.journey.identity.arts.cover=prepared.asset.id;event=saveJourney(admin(),event,event.journey.revision) as typeof event;
 assert.ok((await authorizedArtwork(null,event.id,prepared.asset.id,640)).data.length>0);
 event=journeyAction(admin(),event.id,"archive",event.journey.revision).event! as typeof event;await assert.rejects(authorizedArtwork(null,event.id,prepared.asset.id,640));
 for(const format of ["jpeg","webp"] as const){const image=await sharp(input)[format]().toBuffer();assert.equal((await decodeArtwork(new File([new Uint8Array(image)],`capa.${format}`,{type:`image/${format}`}),"cover")).width,1200);}
});

function speakerEdition(){const base=findJourney("dialogos-para-a-paz"),draft=createJourney(admin(),"paz");return saveJourney(admin(),{...base,id:draft.id,journey:{...draft.journey!,endDate:base.date,year:Number(base.date.slice(0,4))}},draft.journey!.revision);}
test("fotografia preparada exige dono/edição corretos, valida conteúdo e conserva arquivos privados",async()=>{
 let event=speakerEdition();const p={id:"palestrante-sintetico",name:"Pessoa Sintética",role:"Formadora",biography:"",institution:"Instituição Sintética"};event.journey!.presenters=[p];event=saveJourney(admin(),event,event.journey!.revision);
 const input=await sharp({create:{width:800,height:1000,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).png().toBuffer(),file=new File([new Uint8Array(input)],"retrato.png",{type:"image/png"});
 const before=findJourney(event.id),prepared=await uploadArtwork(admin(),event.id,presenterPhotoSlot(p.id),file,event.journey!.revision,async()=>admin(),true);
 assert.deepEqual(findJourney(event.id),before);await assert.rejects(authorizedArtwork(null,event.id,prepared.asset.id,640));
 const thumbnail=await authorizedArtwork(admin(),event.id,prepared.asset.id,640),metadata=await sharp(thumbnail.data).metadata();assert.equal(metadata.height,640);assert.equal(metadata.width,512);assert.equal(metadata.hasAlpha,true);
 const forged=structuredClone(event);forged.journey!.presenters=[{...p,id:"outro-palestrante",photoId:prepared.asset.id}];assert.throws(()=>saveJourney(admin(),forged,event.journey!.revision),/fotografia não autorizada/);
 event.journey!.presenters[0]={...p,photoId:prepared.asset.id,photoPosition:{x:20,y:75}};event=saveJourney(admin(),event,event.journey!.revision);event=journeyAction(admin(),event.id,"publish",event.journey!.revision).event!;
 assert.ok((await authorizedArtwork(null,event.id,prepared.asset.id,640)).data.length>0);
 const other=speakerEdition();other.journey!.presenters=[event.journey!.presenters[0]];assert.throws(()=>saveJourney(admin(),other,other.journey!.revision),/fotografia não autorizada/);
 delete event.journey!.presenters[0].photoId;event=saveJourney(admin(),event,event.journey!.revision);await assert.rejects(authorizedArtwork(null,event.id,prepared.asset.id,640));assert.ok((await authorizedArtwork(admin(),event.id,prepared.asset.id,640)).data.length>0);
 const small=await sharp({create:{width:100,height:100,channels:3,background:"#FFFFFF"}}).png().toBuffer();await assert.rejects(decodeArtwork(new File([new Uint8Array(small)],"pequena.png",{type:"image/png"}),presenterPhotoSlot(p.id)),/Dimensões/);
 await assert.rejects(uploadArtwork(accountView("conta-participante-demo")!,event.id,presenterPhotoSlot(p.id),file,event.journey!.revision,async()=>admin(),true));
});
test("duplicação renova referências de fotografias sem copiar pessoas, inscrições ou perder responsáveis da programação",async()=>{
 const supervisor=accountView(supervisorId,"supervisor")!;let event=speakerEdition();const p={id:"pessoa-para-copia",name:"Palestrante Sintético",role:"Docente",biography:"Apresentação sintética"};
 const bytes=await sharp({create:{width:800,height:1000,channels:3,background:"#7974B5"}}).jpeg().toBuffer();const prepared=await uploadArtwork(supervisor,event.id,presenterPhotoSlot(p.id),new File([new Uint8Array(bytes)],"foto.jpg",{type:"image/jpeg"}),event.journey!.revision,async()=>supervisor,true);
 event.journey!.presenters=[{...p,photoId:prepared.asset.id}];event.activities[0].speaker=p.name;event=saveJourney(supervisor,event,event.journey!.revision);const counts={people:db().prepare("SELECT count(*) AS n FROM people").get()!.n,registrations:portalState().registrations.length};
 const copy=journeyAction(supervisor,event.id,"duplicate",event.journey!.revision).event!,copied=copy.journey!.presenters[0];assert.notEqual(copied.id,p.id);assert.notEqual(copied.photoId,prepared.asset.id);assert.equal(copied.name,p.name);assert.equal(db().prepare("SELECT slot FROM journey_assets WHERE id=?").get(copied.photoId!)!.slot,presenterPhotoSlot(copied.id));
 assert.ok((await authorizedArtwork(supervisor,copy.id,copied.photoId!,320)).data.length>0);assert.equal(db().prepare("SELECT count(*) AS n FROM people").get()!.n,counts.people);assert.equal(portalState().registrations.length,counts.registrations);
 event.journey!.presenters=[];event=saveJourney(supervisor,event,event.journey!.revision);assert.equal(event.activities[0].speaker,p.name);
});
test("validação percorre abas não montadas, exige nome e função e preserva rascunhos incompletos",()=>{
 const event=speakerEdition();event.journey!.presenters=[{id:"vazio",name:"Nome Sintético",role:"",biography:""}];assert.equal(eventEditorIssue(event)?.tab,3);assert.throws(()=>saveJourney(admin(),event,event.journey!.revision),/Palestrantes e Equipe/);
 event.journey!.presenters[0].role="Formadora";event.journey!.identity.palette.primary="#GGGGGG";assert.equal(eventEditorIssue(event)?.tab,1);event.journey!.identity.palette.primary="#533A91";
 event.activities=[{id:"hora-invalida",title:"Oficina",kind:"oficina",time:"29:00",speaker:"",capacity:0}];assert.equal(eventEditorIssue(event)?.tab,2);
 const draft=createJourney(admin(),"mulher");draft.title="Rascunho incompleto";assert.equal(eventEditorIssue(draft),null);assert.ok(saveJourney(admin(),draft,draft.journey!.revision));
});
test("configurar inscrição não exige completar cargos de palestrantes legados nem regrava sua apresentação",()=>{
 let event=speakerEdition();const state=portalState();event.journey!.publication="published";event.journey!.presenters=[{id:"palestrante-legado",name:"Palestrante Sintético Legado",biography:"Texto original"}];state.events=state.events.map(e=>e.id===event.id?event:e);db().prepare("UPDATE portal SET data=? WHERE id=1").run(JSON.stringify(state));
 const original=structuredClone(event.journey!.presenters);event.capacity+=1;event=saveJourney(admin(),event,event.journey!.revision,"registration");assert.deepEqual(event.journey!.presenters,original);assert.throws(()=>saveJourney(admin(),event,event.journey!.revision,"event"),/Palestrantes e Equipe/);
});
