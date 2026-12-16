import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import {
  demoProfile,
  academicOptions,
  institutions,
  representativeOptions,
} from "@/data/demo";
import { initialState, portalReducer } from "@/lib/domain";
import type { PortalAction, PortalState, Registration } from "@/lib/types";
import type {
  AccountView,
  AuditView,
  ProfessionalLink,
  Role,
} from "@/lib/account-types";
import { hashPassword, verifyPassword } from "./password";
import { migrateProfessionalLinks, migrateAccessRoles, migrateJourneyAssets } from "./account-migrations";
import { can, isStaffRole, type Permission } from "@/lib/permissions";
import { publicationOf,settingsFor } from "@/lib/journeys/model";
import {registrationConfigFor,institutionalValues,missingInstitutional,validateAnswers} from "@/lib/journeys/registration-config";

type AccountRow = Omit<AccountView, "links" | "mustChange" | "confirmed"> & {
  hash: string;
  mustChange: number;
  confirmed: number;
};
const globalDb = globalThis as typeof globalThis & {
  portalDb?: DatabaseSync;
  portalReady?: Promise<void>;
  portalDummyHash?: Promise<string>;
};
/** Hash aleatório para CPF inexistente: mesmo custo de verificação, sem depender de contas de exemplo. */
function dummyHash() {
  return (globalDb.portalDummyHash ||= hashPassword(randomBytes(32).toString("base64url")));
}
/** Portal servido fora do loopback (PORTAL_ORIGIN definido), exceto bases isoladas de teste. */
export const exposedDeployment = () =>
  !!process.env.PORTAL_ORIGIN && process.env.PORTAL_TEST_MODE !== "1";
export const LOGIN_LIMITS = {
  windowMs: 900000,
  cpfClient: 5,
  cpf: 20,
  client: 30,
  global: 500,
} as const;
export function db() {
  if (!globalDb.portalDb) {
    // Base criada em execução; não incluir arquivos locais no rastreamento do build.
    const file = path.resolve(
      /* turbopackIgnore: true */
      process.env.PORTAL_DB_PATH || ".local/portal.sqlite",
    );
    mkdirSync(path.dirname(file), { recursive: true });
    const conn = new DatabaseSync(file);
    conn.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
      CREATE TABLE IF NOT EXISTS people(id TEXT PRIMARY KEY, cpf TEXT UNIQUE NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, academic TEXT NOT NULL, nationality TEXT NOT NULL, gender TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS accounts(id TEXT PRIMARY KEY, personId TEXT UNIQUE NOT NULL REFERENCES people(id), role TEXT NOT NULL, status TEXT NOT NULL, hash TEXT NOT NULL, mustChange INTEGER NOT NULL, confirmed INTEGER NOT NULL, lastAccess TEXT, createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL, lastReset TEXT);
      CREATE TABLE IF NOT EXISTS links(id TEXT PRIMARY KEY, personId TEXT NOT NULL REFERENCES people(id), enrollment TEXT NOT NULL, gre TEXT NOT NULL, city TEXT NOT NULL, school TEXT NOT NULL, representative TEXT NOT NULL, UNIQUE(personId,enrollment));
      CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY, accountId TEXT NOT NULL REFERENCES accounts(id), expires INTEGER NOT NULL, touched INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS audit(id TEXT PRIMARY KEY, actor TEXT NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL, details TEXT NOT NULL, createdAt TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS attempts(key TEXT PRIMARY KEY, count INTEGER NOT NULL, since INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS portal(id INTEGER PRIMARY KEY CHECK(id=1), data TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS participant_history(
        id TEXT PRIMARY KEY,
        personId TEXT REFERENCES people(id),
        cpf TEXT NOT NULL,
        registrationId TEXT,
        themeId TEXT NOT NULL,
        journeyName TEXT NOT NULL,
        eventTitle TEXT NOT NULL,
        edition TEXT NOT NULL DEFAULT '',
        eventDate TEXT NOT NULL,
        location TEXT NOT NULL DEFAULT '',
        participation TEXT NOT NULL CHECK(participation IN ('confirmada','nao_confirmada','nao_registrada')),
        professionalSnapshot TEXT NOT NULL DEFAULT '{}',
        createdAt TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS participant_history_owner ON participant_history(personId,cpf);
      CREATE UNIQUE INDEX IF NOT EXISTS participant_history_registration ON participant_history(registrationId) WHERE registrationId IS NOT NULL;
      CREATE TABLE IF NOT EXISTS participant_certificates(
        id TEXT PRIMARY KEY,
        historyId TEXT NOT NULL REFERENCES participant_history(id),
        storageKey TEXT NOT NULL,
        downloadName TEXT NOT NULL,
        issuedAt TEXT NOT NULL,
        revokedAt TEXT
      );`);
    try {
      migrateProfessionalLinks(conn);
      migrateAccessRoles(conn);
      migrateJourneyAssets(conn);
    } catch (error) {
      if (conn.isTransaction) conn.exec("ROLLBACK");
      conn.close();
      throw error;
    }
    globalDb.portalDb = conn;
  }
  return globalDb.portalDb;
}
export function transaction<T>(fn: () => T): T {
  db().exec("BEGIN IMMEDIATE");
  try {
    const value = fn();
    db().exec("COMMIT");
    return value;
  } catch (error) {
    db().exec("ROLLBACK");
    throw error;
  }
}
export function audit(
  actor: string,
  action: string,
  target: string,
  details = "",
) {
  db()
    .prepare("INSERT INTO audit VALUES(?,?,?,?,?,?)")
    .run(
      randomUUID(),
      actor,
      action,
      target,
      details,
      new Date().toISOString(),
    );
}
export function linksFor(personId: string): ProfessionalLink[] {
  return (
    db()
      .prepare("SELECT * FROM links WHERE personId=? ORDER BY enrollment")
      .all(personId) as ProfessionalLink[]
  ).map((link) => ({ ...link }));
}
export function accountRow(id: string) {
  return db()
    .prepare(
      "SELECT a.*,p.cpf,p.name,p.email,p.phone,p.academic,p.nationality,p.gender FROM accounts a JOIN people p ON p.id=a.personId WHERE a.id=?",
    )
    .get(id) as AccountRow | undefined;
}
export function accountView(id: string, requestedRole?: Role): AccountView | null {
  const row = accountRow(id);
  if (!row) return null;
  const membership = (requestedRole
    ? db().prepare("SELECT role,status FROM account_roles WHERE accountId=? AND role=?").get(id, requestedRole)
    : db().prepare("SELECT role,status FROM account_roles WHERE accountId=? ORDER BY CASE WHEN role=? THEN 0 ELSE 1 END,role LIMIT 1").get(id, row.role)) as { role: Role; status: AccountView["status"] } | undefined;
  if (!membership) return null;
  const { hash: _hash, ...safe } = row;
  void _hash;
  const profile = isStaffRole(membership.role)
    ? db().prepare("SELECT name,email,phone FROM collaborators WHERE accountId=?").get(id) as { name: string; email: string; phone: string } | undefined
    : undefined;
  if (isStaffRole(membership.role) && !profile) return null;
  return {
    ...safe,
    ...profile,
    role: membership.role,
    status: membership.status,
    mustChange: !!row.mustChange,
    confirmed: !!row.confirmed,
    links: isStaffRole(membership.role) ? [] : linksFor(row.personId),
    ...(isStaffRole(membership.role) ? { academic: "", nationality: "", gender: "" } : {}),
  };
}
export async function ready() {
  if (!globalDb.portalReady) globalDb.portalReady = seed();
  await globalDb.portalReady;
}
export async function seed() {
  db();
  if (db().prepare("SELECT id FROM accounts LIMIT 1").get()) return;
  const [participantHash, adminHash] = await Promise.all([
    hashPassword("Participante@2026!"),
    hashPassword("AdminLocal@2026!"),
  ]);
  transaction(() => {
    if (db().prepare("SELECT id FROM accounts LIMIT 1").get()) return;
    const now = new Date().toISOString();
    for (const [id, cpf, name, email, role] of [
      [
        demoProfile.id,
        "00000000000",
        demoProfile.name,
        demoProfile.email,
        "participante",
      ],
      [
        "outra-pessoa-demo",
        "00000000001",
        "Participante Fictício B",
        "participante-b@example.com",
        "participante",
      ],
      [
        "admin-demo",
        "99999999999",
        "Administrador Exemplo",
        "admin@example.com",
        "admin",
      ],
    ]) {
      db()
        .prepare("INSERT INTO people VALUES(?,?,?,?,?,?,?,?)")
        .run(
          id,
          cpf,
          name,
          email,
          demoProfile.phone,
          academicOptions[0],
          "",
          "",
        );
      db()
        .prepare("INSERT INTO accounts VALUES(?,?,?,?,?,?,?,?,?,?,?)")
        .run(
          `conta-${id}`,
          id,
          role,
          "ativo",
          role === "admin" ? adminHash : participantHash,
          // Senha de exemplo é pública: fora do loopback exige troca no primeiro acesso.
          role === "admin" && !exposedDeployment() ? 0 : 1,
          role === "admin" ? 1 : 0,
          null,
          now,
          now,
          null,
        );
      db().prepare("INSERT INTO account_roles VALUES(?,?,?)").run(`conta-${id}`, role, "ativo");
      if (role === "admin")
        db().prepare("INSERT INTO collaborators VALUES(?,?,?,?,?,?,?,?)").run(`conta-${id}`, name, email, demoProfile.phone, "", "", now, now);
      db()
        .prepare(
          "INSERT INTO links(id,personId,enrollment,gre,city,school,representative) VALUES(?,?,?,?,?,?,?)",
        )
        .run(
          `vinculo-${id}`,
          id,
          id === demoProfile.id ? "000001" : "000002",
          institutions[0].gre,
          institutions[0].cities[0].name,
          institutions[0].cities[0].schools[0],
          representativeOptions[0],
        );
    }
    db()
      .prepare("INSERT INTO portal VALUES(1,?)")
      .run(JSON.stringify(initialState()));
    audit("sistema", "base_ficticia_criada", "local");
  });
}
export const tokenHash = (token: string) =>
  createHash("sha256").update(token).digest("hex");
export function newSession(accountId: string, accessRole?: Role) {
  const account = accountView(accountId, accessRole);
  if (!account || account.status !== "ativo") throw new AccessError("Acesso indisponível.", 401);
  const token = randomBytes(32).toString("base64url");
  const now = Date.now();
  db()
    .prepare("DELETE FROM sessions WHERE expires<? OR touched<?")
    .run(now, now - 1800000);
  db()
    .prepare("INSERT INTO sessions(hash,accountId,expires,touched,accessRole) VALUES(?,?,?,?,?)")
    .run(tokenHash(token), accountId, now + 28800000, now, account.role);
  return token;
}
export function sessionAccount(token?: string, touch = true) {
  if (!token || token.length !== 43) return null;
  const now = Date.now();
  const session = db()
    .prepare("SELECT * FROM sessions WHERE hash=? AND expires>? AND touched>?")
    .get(tokenHash(token), now, now - 1800000) as
    { accountId: string; touched: number; accessRole: Role } | undefined;
  if (!session) return null;
  const account = accountView(session.accountId, session.accessRole);
  if (!account || account.status !== "ativo") return null;
  if (touch && now - session.touched > 60000)
    db()
      .prepare("UPDATE sessions SET touched=? WHERE hash=?")
      .run(now, tokenHash(token));
  return account;
}
export function revoke(accountId: string) {
  db().prepare("DELETE FROM sessions WHERE accountId=?").run(accountId);
}
export function revokeToken(token: string) {
  db().prepare("DELETE FROM sessions WHERE hash=?").run(tokenHash(token));
}
export class AccessError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}
export function requireRole(
  account: AccountView | null,
  role?: Role,
  onboarding = false,
): AccountView {
  if (!account) throw new AccessError("Entre novamente para continuar.", 401);
  if (account.status !== "ativo") throw new AccessError("Acesso não autorizado.", 403);
  if (role && account.role !== role)
    throw new AccessError("Acesso não autorizado.", 403);
  if (!onboarding && account.mustChange)
    throw new AccessError("Altere sua senha para continuar.", 403);
  return account;
}
export function requirePermission(account: AccountView | null, permission: Permission) {
  const actor = requireRole(account);
  if (!can(actor.role, permission)) throw new AccessError("Acesso não autorizado.", 403);
  return actor;
}
export function destination(account: AccountView) {
  if (account.mustChange)
    return isStaffRole(account.role)
      ? "/admin/alterar-senha"
      : "/participante/alterar-senha";
  return isStaffRole(account.role)
    ? "/admin/participantes"
    : "/participante/perfil";
}
/**
 * client identifica a origem da requisição apenas quando há proxy confiável configurado
 * (ver clientAddress em auth.ts). Sem ele, CPF+cliente equivale ao limite por CPF anterior.
 */
export async function login(cpf: string, password: string, role: Role, client = "") {
  await ready();
  const scope = isStaffRole(role) ? "staff" : role;
  const now = Date.now();
  const since = now - LOGIN_LIMITS.windowMs;
  // Falhas de um cliente não bloqueiam o mesmo CPF vindo de outro cliente; o limite por CPF
  // isolado é mais alto e o global só funciona como disjuntor contra abuso em massa.
  const limits: [string, number][] = [
    [tokenHash(`${scope}:${cpf}:${client}`), LOGIN_LIMITS.cpfClient],
    ...(client ? [[tokenHash(`${scope}:${cpf}`), LOGIN_LIMITS.cpf] as [string, number], [tokenHash(`cliente:${client}`), LOGIN_LIMITS.client] as [string, number]] : []),
    ["global", LOGIN_LIMITS.global],
  ];
  const bucket = (k: string) =>
    db().prepare("SELECT count,since FROM attempts WHERE key=?").get(k) as
      { count: number; since: number } | undefined;
  const limited = (k: string, max: number) => {
    const b = bucket(k);
    return !!b && b.since > since && b.count >= max;
  };
  const windows = transaction(() => {
    if (limits.some(([k, max]) => limited(k, max)))
      throw new AccessError(
        "Não foi possível entrar. Aguarde 15 minutos e tente novamente.",
        429,
      );
    // Reserva antes do hash para que requisições simultâneas não contornem o limite.
    for (const [k] of limits)
      db()
        .prepare(
          "INSERT INTO attempts VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN since<? THEN 1 ELSE count+1 END,since=CASE WHEN since<? THEN excluded.since ELSE since END",
        )
        .run(k, now, since, since);
    return new Map(limits.map(([k]) => [k, bucket(k)!.since]));
  });
  const row = db()
    .prepare(
      "SELECT a.id,a.hash,a.status,a.role FROM accounts a JOIN people p ON p.id=a.personId WHERE p.cpf=?",
    )
    .get(cpf) as
    { id: string; hash: string; status: string; role: string } | undefined;
  const correct = await verifyPassword(password, row?.hash || (await dummyHash()));
  // Reconsulta após o hash: bloqueio/reset simultâneo deve invalidar o login.
  try {
    return transaction(() => {
      const current = row && accountRow(row.id);
      const staffRole = row && role === "admin"
        ? db().prepare("SELECT role FROM account_roles WHERE accountId=? AND role IN ('admin','supervisor')").get(row.id)?.role as Role | undefined
        : role;
      const access = current && staffRole && accountView(current.id, staffRole);
      if (
        !correct ||
        !current ||
        current.hash !== row?.hash ||
        !access || access.status !== "ativo"
      )
        throw new AccessError(
          "CPF ou senha inválidos. Verifique os dados e tente novamente.",
          401,
        );
      // Sucesso limpa os contadores do CPF e devolve a reserva dos contadores compartilhados.
      for (const [k] of limits.slice(0, client ? 2 : 1))
        db().prepare("DELETE FROM attempts WHERE key=?").run(k);
      for (const [k] of limits.slice(client ? 2 : 1))
        db()
          .prepare(
            "UPDATE attempts SET count=MAX(0,count-1) WHERE key=? AND since=?",
          )
          .run(k, windows.get(k)!);
      const nowIso = new Date().toISOString();
      db()
        .prepare("UPDATE accounts SET lastAccess=?,updatedAt=? WHERE id=?")
        .run(nowIso, nowIso, current.id);
      audit(current.id, "login", current.id);
      return {
        account: accountView(current.id, access.role)!,
        token: newSession(current.id, access.role),
      };
    });
  } catch (error) {
    if (error instanceof AccessError)
      audit("anonimo", "login_recusado", "acesso");
    throw error;
  }
}
export function portalState(): PortalState {
  return JSON.parse(
    (
      db().prepare("SELECT data FROM portal WHERE id=1").get() as {
        data: string;
      }
    ).data,
  );
}
/**
 * Projeção enviada ao navegador. Inscrições de terceiros viram linhas de ocupação agregadas
 * por evento/atividades (`count`), sem dados pessoais: o tamanho cresce com as combinações de
 * atividades, não com o número de inscrições.
 * staffDetails=false: a equipe recebe a mesma projeção pública (usado fora da gestão legada,
 * para não carregar dados pessoais de todas as inscrições em todas as páginas).
 */
export function visibleState(
  account: AccountView | null,
  { staffDetails = true }: { staffDetails?: boolean } = {},
): PortalState {
  if (account?.mustChange) account = null;
  const state = portalState();
  const events = account && can(account.role, "events:read") ? state.events : state.events.filter((event) => publicationOf(event) === "published" || (publicationOf(event) === "archived" && account?.role === "participante" && (state.registrations.some((r) => r.eventId === event.id && r.participantId === account.personId && r.status === "inscrito")||hasOwnJourneyHistory(account,event.id))));
  const visible = new Set(events.map((event) => event.id));
  const details = !!account && staffDetails && can(account.role, "registrations:read");
  const registrations: Registration[] = [];
  const occupancy = new Map<string, Registration>();
  for (const r of state.registrations) {
    if (!visible.has(r.eventId)) continue;
    if (details || (account?.role === "participante" && r.participantId === account.personId)) {
      registrations.push(r);
      continue;
    }
    if (r.status !== "inscrito") continue;
    const activityIds = [...r.activityIds].sort();
    const key = JSON.stringify([r.eventId, activityIds]);
    const row = occupancy.get(key);
    if (row) row.count = (row.count ?? 1) + 1;
    else
      occupancy.set(key, {
        id: `ocupacao-${occupancy.size}`,
        eventId: r.eventId,
        activityIds,
        status: r.status,
        count: 1,
        participantId: "ocupacao",
        professionalLinkId: undefined,
        function: undefined,
        inep: undefined,
        enrollment: undefined,
        gre: "",
        city: "",
        school: "",
        academic: "",
        representative: "",
        nationality: "",
        gender: "",
      });
  }
  return {
    ...state,
    events,
    notice: "",
    registrations: [...registrations, ...occupancy.values()],
  };
}
export function hasOwnJourneyHistory(account:AccountView,eventId:string){
 return !!db().prepare("SELECT id FROM participant_history WHERE eventId=? AND (personId=? OR (personId IS NULL AND cpf=?)) LIMIT 1").get(eventId,account.personId,account.cpf);
}
export function mutatePortal(
  account: AccountView | null,
  action: PortalAction,
) {
  const actor = requireRole(account);
  return transaction(() => {
    const state = portalState();
    if (action.type === "register") {
      const registration = action.registration;
      requireRole(actor, "participante");
      if (registration.participantId !== actor.personId)
        throw new AccessError("Inscrição não autorizada.", 403);
      const link = actor.links.find(
        (l) => l.id === registration.professionalLinkId,
      );
      if (!link)
        throw new AccessError(
          "Escolha um vínculo cadastrado da sua conta.",
          403,
        );
      const event=state.events.find(e=>e.id===registration.eventId);
      if(!event)throw new AccessError("Evento não encontrado.",404);
      const config=registrationConfigFor(event);
      if(config.version>0&&registration.formVersion!==config.version)throw new AccessError("O formulário de inscrição mudou. Recarregue antes de confirmar.",409);
      const missing=missingInstitutional(config,institutionalValues(actor,link));if(missing)throw new AccessError(missing);
      const result=validateAnswers(config,registration.answerValues||{});if(result.error)throw new AccessError(result.error);
      const {questions:_questions,...formSnapshot}=config;void _questions;
      action = {
        ...action,
        registration: {
          ...action.registration,
          professionalLinkId: link.id,
          enrollment: link.enrollment,
          gre: link.gre,
          city: link.city,
          school: link.school,
          representative: link.representative,
          function: link.function||"",
          inep: link.inep||"",
          academic: actor.academic,
          nationality:config.fields.nationality?.visible?actor.nationality:"",
          gender:config.fields.gender?.visible?actor.gender:"",
          answers:result.answers,
          formVersion:config.version,
          formSnapshot:structuredClone(formSnapshot),
        },
      };
      delete action.registration.answerValues;
      if (state.registrations.some((r) => r.id === registration.id))
        throw new AccessError("Identificador de inscrição indisponível.");
    } else if (action.type === "cancel") {
      const id = action.id;
      const r = state.registrations.find((item) => item.id === id);
      if (!r || (!can(actor.role, "registrations:manage") && (actor.role !== "participante" || r.participantId !== actor.personId)))
        throw new AccessError("Inscrição não encontrada.", 404);
    } else if (action.type === "save-event") {
      const eventId = action.event.id;
      if(state.events.find(event=>event.id===eventId)?.journey)throw new AccessError("Use Gestão de Formações para editar esta edição.",409);
      requirePermission(actor, state.events.some((event) => event.id === eventId) ? "events:update" : "events:create");
    } else requirePermission(actor, "events:restore");
    let next = portalReducer(state, action);
    const savedId=action.type==="save-event"?action.event.id:null;
    if(savedId&&!state.events.some(e=>e.id===savedId)&&next.events!==state.events){
      next.events=next.events.map(e=>{if(e.id!==savedId)return e;const journey=settingsFor(e);journey.publication="draft";journey.revision=1;journey.clock="live";return {...e,journey};});
    }
    if(action.type==="reset"){
      const protectedEvents=state.events.filter(e=>e.journey||state.registrations.some(r=>r.eventId===e.id)||db().prepare("SELECT id FROM participant_history WHERE eventId=? OR (themeId=? AND eventTitle=? AND eventDate=?) LIMIT 1").get(e.id,e.themeId,e.title,e.date));
      next={...next,events:[...next.events.filter(e=>!protectedEvents.some(p=>p.id===e.id)),...protectedEvents],registrations:state.registrations,notice:"Exemplos sem vínculos restaurados. Jornadas personalizadas e registros associados foram preservados."};
    }
    // Reducer rejeita ações inválidas sem alterar as coleções.
    if (
      (action.type === "register" &&
        next.registrations === state.registrations) ||
      (action.type === "save-event" && next.events === state.events)
    )
      throw new AccessError(next.notice || "Operação inválida.");
    if(action.type==="save-event"){
      const old=state.events.find(e=>e.id===savedId);
      if(old&&db().prepare("SELECT id FROM participant_history WHERE eventId IS NULL AND themeId=? AND eventTitle=? AND eventDate=? LIMIT 1").get(old.themeId,old.title,old.date)){
        const unique=state.events.filter(e=>e.themeId===old.themeId&&e.title===old.title&&e.date===old.date).length===1;
        if(!unique&&(old.title!==action.event.title||old.date!==action.event.date||old.themeId!==action.event.themeId))throw new AccessError("Há históricos antigos com identificação ambígua. Preserve título, data e temática até revisar esses vínculos.",409);
        if(unique)db().prepare("UPDATE participant_history SET eventId=? WHERE eventId IS NULL AND themeId=? AND eventTitle=? AND eventDate=?").run(old.id,old.themeId,old.title,old.date);
      }
    }
    db()
      .prepare("UPDATE portal SET data=? WHERE id=1")
      .run(JSON.stringify(next));
    audit(
      actor.id,
      `portal_${action.type}`,
      action.type === "cancel" ? action.id : "eventos",
    );
    return { state: visibleState(actor), notice: next.notice };
  });
}
export function listAccounts() {
  const links = new Map<string, ProfessionalLink[]>();
  for (const link of db().prepare("SELECT * FROM links ORDER BY enrollment").all() as ProfessionalLink[]) {
    const list = links.get(link.personId) || [];
    list.push({ ...link });
    links.set(link.personId, list);
  }
  // Duas consultas para toda a base, sem expor hashes ou consultar cada conta.
  return (db().prepare(`SELECT a.id,a.personId,r.role,r.status,a.mustChange,a.confirmed,
    a.lastAccess,a.createdAt,a.updatedAt,a.lastReset,p.cpf,p.name,p.email,p.phone,
    p.academic,p.nationality,p.gender FROM accounts a JOIN people p ON p.id=a.personId
    JOIN account_roles r ON r.accountId=a.id AND r.role='participante'
    ORDER BY a.createdAt DESC`).all() as Omit<AccountRow, "hash">[])
    .map((row): AccountView => ({ ...row, mustChange: !!row.mustChange,
      confirmed: !!row.confirmed, links: links.get(row.personId) || [] }));
}
export function accountAudit(id: string) {
  return (
    db()
      .prepare(
        "SELECT * FROM audit WHERE target=? ORDER BY createdAt DESC LIMIT 100",
      )
      .all(id) as AuditView[]
  ).map((row) => ({ ...row }));
}
export function saveLinks(
  personId: string,
  links: Omit<ProfessionalLink, "personId">[],
) {
  for (const l of links)
    db()
      .prepare(
        `INSERT INTO links(id,personId,enrollment,gre,city,school,representative,inep,function,curricular)
        VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET
        enrollment=excluded.enrollment,gre=excluded.gre,city=excluded.city,school=excluded.school,
        representative=excluded.representative,inep=excluded.inep,function=excluded.function,curricular=excluded.curricular
        WHERE links.personId=excluded.personId`,
      )
      .run(
        l.id || randomUUID(),
        personId,
        l.enrollment,
        l.gre,
        l.city,
        l.school,
        l.representative,
        l.inep || "",
        l.function || "",
        l.curricular || "",
      );
}
export function saveProfile(
  personId: string,
  profile: {
    email: string;
    phone: string;
    academic: string;
    nationality: string;
    gender: string;
  },
) {
  db()
    .prepare(
      "UPDATE people SET email=?,phone=?,academic=?,nationality=?,gender=? WHERE id=?",
    )
    .run(
      profile.email,
      profile.phone,
      profile.academic,
      profile.nationality,
      profile.gender,
      personId,
    );
}
export function ownRegistrations(account: AccountView): Registration[] {
  return portalState().registrations.filter(
    (r) => r.participantId === account.personId,
  );
}
