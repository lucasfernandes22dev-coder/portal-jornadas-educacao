import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import {
  accountRow,
  accountView,
  audit,
  db,
  destination,
  listAccounts,
  login,
  mutatePortal,
  newSession,
  portalState,
  ready,
  requirePermission,
  sessionAccount,
  visibleState,
} from "../src/server/store";
import {
  collaboratorView,
  listCollaborators,
  manageCollaborator,
} from "../src/server/collaborators";
import { migrateAccessRoles } from "../src/server/account-migrations";
import { can, permissionRoles, staffNavigation } from "../src/lib/permissions";
import { previewFile } from "../src/server/participant-import";
import { verifyPassword } from "../src/server/password";
import type { AccountView } from "../src/lib/account-types";
process.env.PORTAL_DB_PATH = `.local/v13-unit-${process.pid}.sqlite`;
process.env.PORTAL_TEST_MODE = "1";
before(ready);
after(() => db().close());
const admin = () => accountView("conta-admin-demo", "admin")!;
const input = (index: number, role = "supervisor") => ({
  name: `Colaborador Sintético ${index}`,
  cpf: String(index).padStart(11, "0"),
  email: `colaborador${index}@example.com`,
  role,
});
async function create(index: number, role = "supervisor") {
  return manageCollaborator(
    admin(),
    { action: "create", collaborator: input(index, role) },
    async () => admin(),
  );
}
async function action(id: string, operation: string, collaborator?: unknown) {
  return manageCollaborator(
    admin(),
    { action: operation, id, collaborator },
    async () => admin(),
  );
}
let supervisorId: string, supervisorPassword: string;

test("matriz central nega toda escrita de participantes/colaboradores ao supervisor e preserva menus separados", () => {
  for (const permission of Object.keys(
    permissionRoles,
  ) as (keyof typeof permissionRoles)[]) {
    if (
      permission.startsWith("collaborators:") ||
      (permission.startsWith("participants:") &&
        permission !== "participants:read")
    )
      assert.equal(can("supervisor", permission), false, permission);
  }
  for (const permission of [
    "events:read",
    "events:update",
    "registrations:read",
    "registrations:manage",
    "future:checkin",
    "future:evaluations:read",
    "future:reports:read",
  ] as const)
    assert.equal(can("supervisor", permission), true);
  assert.equal(can("supervisor", "events:create"), true);
  assert.equal(can("supervisor", "events:delete"), false);
  assert.deepEqual(
    staffNavigation("supervisor").map((n) => n.href),
    ["/admin/jornadas", "/admin/participantes", "/admin/alterar-senha"],
  );
  assert.equal(staffNavigation("admin").length, 5);
  assert.equal(staffNavigation("participante").length, 0);
  assert.throws(() =>
    requirePermission(
      accountView("conta-participante-demo"),
      "participants:read",
    ),
  );
});

test("último administrador ativo não pode ser desativado nem rebaixado, sem modificar auditoria ou sessão", async () => {
  const target = collaboratorView(admin().id)!,
    session = newSession(admin().id, "admin");
  const before = db().prepare("SELECT count(*) AS n FROM audit").get()?.n;
  await assert.rejects(action(target.id, "deactivate"), /último administrador/);
  await assert.rejects(
    action(target.id, "update", { ...target, role: "supervisor" }),
    /último administrador/,
  );
  assert.equal(sessionAccount(session)?.role, "admin");
  assert.equal(
    db().prepare("SELECT count(*) AS n FROM audit").get()?.n,
    before,
  );
});

test("cadastro de colaborador sem campos escolares gera credencial e não cria participante ou vínculo", async () => {
  const before = listAccounts().length;
  const result = await create(301);
  supervisorId = result.collaborator!.id;
  supervisorPassword = result.password!;
  assert.equal(result.collaborator!.role, "supervisor");
  assert.equal(result.collaborator!.sector, "");
  assert.equal(accountView(supervisorId, "participante"), null);
  assert.deepEqual(accountView(supervisorId, "supervisor")!.links, []);
  assert.equal(listAccounts().length, before);
  assert.equal(
    db()
      .prepare("SELECT count(*) AS n FROM links WHERE personId=?")
      .get(result.collaborator!.personId)?.n,
    0,
  );
  assert.ok(
    await verifyPassword(supervisorPassword, accountRow(supervisorId)!.hash),
  );
  assert.ok(!JSON.stringify(listCollaborators()).includes("scrypt$"));
  await assert.rejects(create(301), /já vinculado/);
});

test("login administrativo resolve papel no banco, exige senha inicial e contexto não vira participante", async () => {
  const initial = await login(input(301).cpf, supervisorPassword, "admin");
  assert.equal(initial.account.role, "supervisor");
  assert.equal(destination(initial.account), "/admin/alterar-senha");
  assert.throws(
    () => requirePermission(initial.account, "participants:read"),
    /senha/,
  );
  db().prepare("UPDATE accounts SET mustChange=0 WHERE id=?").run(supervisorId);
  const access = await login(input(301).cpf, supervisorPassword, "supervisor");
  assert.equal(sessionAccount(access.token)?.role, "supervisor");
  assert.equal(destination(access.account), "/admin/participantes");
  assert.throws(
    () => requirePermission(access.account, "participants:import"),
    /autorizado/,
  );
  await assert.rejects(
    login(input(301).cpf, supervisorPassword, "participante"),
    /CPF ou senha/,
  );
  await assert.rejects(
    manageCollaborator(
      access.account,
      { action: "create", collaborator: input(302) },
      async () => access.account,
    ),
    /autorizado/,
  );
});

test("supervisor edita eventos, cria rascunhos e gerencia cancelamento, sem restaurar a base", () => {
  const supervisor = accountView(supervisorId, "supervisor")!,
    state = portalState(),
    event = state.events[0];
  const edited = { ...event, title: "Evento Sintético Revisado" };
  mutatePortal(supervisor, { type: "save-event", event: edited });
  assert.equal(portalState().events[0].title, edited.title);
  mutatePortal(supervisor, {
        type: "save-event",
        event: { ...event, id: "novo-supervisor" },
      });
  assert.equal(portalState().events.find(e=>e.id==="novo-supervisor")?.journey?.publication,"draft");
  assert.throws(
    () => mutatePortal(supervisor, { type: "reset" }),
    /autorizado/,
  );
  const registration = state.registrations.find(
    (r) => r.status === "inscrito",
  )!;
  assert.ok(
    visibleState(supervisor).registrations.some(
      (r) => r.id === registration.id,
    ),
  );
  mutatePortal(supervisor, { type: "cancel", id: registration.id });
  assert.equal(
    portalState().registrations.find((r) => r.id === registration.id)?.status,
    "cancelado",
  );
  assert.throws(
    () =>
      mutatePortal(supervisor, {
        type: "register",
        registration: { ...registration, id: "indevida" },
      }),
    /autorizado/,
  );
});

test("mudança de papel e situação revogam sessões; reativação não recupera token antigo", async () => {
  const old = newSession(supervisorId, "supervisor"),
    target = collaboratorView(supervisorId)!;
  await action(supervisorId, "update", {
    ...target,
    role: "admin",
    sector: "Setor Sintético",
    teamFunction: "Apoio",
  });
  assert.equal(sessionAccount(old), null);
  assert.equal(accountView(supervisorId, "supervisor"), null);
  const adminSession = newSession(supervisorId, "admin");
  await action(supervisorId, "deactivate");
  assert.equal(sessionAccount(adminSession), null);
  await assert.rejects(
    login(target.cpf, supervisorPassword, "admin"),
    /CPF ou senha/,
  );
  await action(supervisorId, "activate");
  assert.equal(sessionAccount(adminSession), null);
  assert.equal(
    (await login(target.cpf, supervisorPassword, "admin")).account.role,
    "admin",
  );
  await action(supervisorId, "update", {
    ...collaboratorView(supervisorId)!,
    role: "supervisor",
  });
});

test("redefinição administrativa não consulta senha e exige nova troca; supervisor não redefine terceiros", async () => {
  const oldHash = accountRow(supervisorId)!.hash,
    session = newSession(supervisorId, "supervisor");
  const result = await action(supervisorId, "reset");
  supervisorPassword = result.password!;
  assert.equal(sessionAccount(session), null);
  assert.notEqual(accountRow(supervisorId)!.hash, oldHash);
  assert.ok(
    await verifyPassword(supervisorPassword, accountRow(supervisorId)!.hash),
  );
  assert.equal(
    (await login(input(301).cpf, supervisorPassword, "admin")).account
      .mustChange,
    true,
  );
  assert.ok(
    !JSON.stringify(db().prepare("SELECT * FROM audit").all()).includes(
      supervisorPassword,
    ),
  );
  db().prepare("UPDATE accounts SET mustChange=0 WHERE id=?").run(supervisorId);
  const supervisor = accountView(supervisorId, "supervisor")!;
  await assert.rejects(
    manageCollaborator(
      supervisor,
      { action: "reset", id: admin().id },
      async () => supervisor,
    ),
    /autorizado/,
  );
});

test("mesmo CPF compartilha credencial, mas mantém cadastro institucional, contatos e status de acesso separados", async () => {
  const participant = accountView("conta-participante-demo", "participante")!,
    hash = accountRow(participant.id)!.hash;
  const originalPerson = db()
    .prepare("SELECT * FROM people WHERE id=?")
    .get(participant.personId);
  const sessions = [newSession(participant.id, "participante")];
  const before = Number(
    db().prepare("SELECT count(*) AS n FROM accounts").get()?.n,
  );
  const created = await manageCollaborator(
    admin(),
    {
      action: "create",
      collaborator: {
        ...input(303),
        cpf: participant.cpf,
        name: "Supervisor Sintético Separado",
      },
    },
    async () => admin(),
  );
  assert.equal(created.collaborator!.id, participant.id);
  assert.equal(created.password, undefined);
  assert.equal(
    Number(db().prepare("SELECT count(*) AS n FROM accounts").get()?.n),
    before,
  );
  assert.equal(accountRow(participant.id)!.hash, hash);
  assert.deepEqual(
    db().prepare("SELECT * FROM people WHERE id=?").get(participant.personId),
    originalPerson,
  );
  assert.deepEqual(
    accountView(participant.id, "participante")!.links,
    participant.links,
  );
  assert.equal(
    accountView(participant.id, "supervisor")!.name,
    "Supervisor Sintético Separado",
  );
  assert.equal(sessionAccount(sessions[0]), null);
  db()
    .prepare("UPDATE accounts SET mustChange=0 WHERE id=?")
    .run(participant.id);
  const staffSession = newSession(participant.id, "supervisor"),
    participantSession = newSession(participant.id, "participante");
  assert.equal(sessionAccount(participantSession)?.role, "participante");
  assert.throws(
    () =>
      requirePermission(
        sessionAccount(participantSession),
        "participants:read",
      ),
    /autorizado/,
  );
  await action(participant.id, "deactivate");
  assert.equal(sessionAccount(staffSession), null);
  assert.equal(sessionAccount(participantSession), null);
  assert.equal(accountView(participant.id, "participante")!.status, "ativo");
  assert.equal(
    (await login(participant.cpf, "Participante@2026!", "participante")).account
      .role,
    "participante",
  );
});

test("importador não habilita colaborador como participante automaticamente nem atribui perfis elevados", async () => {
  const before = listAccounts().length;
  const preview = await previewFile(
    new File(
      [
        `Nome completo;CPF;E-mail;Código INEP;role\n${input(301).name};${input(301).cpf};${input(301).email};00000001;admin`,
      ],
      "sintetico.csv",
    ),
    admin(),
  );
  assert.equal(preview.counts.inconsistente, 1);
  assert.equal(preview.canImport, false);
  assert.equal(listAccounts().length, before);
});

test("migração aditiva conserva credenciais, sessões antigas e separa explicitamente os acessos", () => {
  const conn = new DatabaseSync(":memory:");
  conn.exec(`PRAGMA foreign_keys=ON; PRAGMA user_version=2;
    CREATE TABLE people(id TEXT PRIMARY KEY,cpf TEXT,name TEXT,email TEXT,phone TEXT);
    CREATE TABLE accounts(id TEXT PRIMARY KEY,personId TEXT REFERENCES people(id),role TEXT,status TEXT,hash TEXT,mustChange INTEGER,confirmed INTEGER,lastAccess TEXT,createdAt TEXT,updatedAt TEXT,lastReset TEXT);
    CREATE TABLE sessions(hash TEXT PRIMARY KEY,accountId TEXT REFERENCES accounts(id),expires INTEGER,touched INTEGER);
    INSERT INTO people VALUES('p','00000000000','Sintético','s@example.com','');
    INSERT INTO people VALUES('a','99999999999','Admin Exemplo','a@example.com','');
    INSERT INTO accounts VALUES('cp','p','participante','ativo','hash-participante',1,0,null,'data','data',null);
    INSERT INTO accounts VALUES('ca','a','admin','ativo','hash-admin',0,1,null,'data','data',null);
    INSERT INTO sessions VALUES('token-antigo','ca',123,12);`);
  const accounts = conn.prepare("SELECT * FROM accounts").all(),
    sessions = conn
      .prepare("SELECT hash,accountId,expires,touched FROM sessions")
      .all();
  migrateAccessRoles(conn);
  assert.deepEqual(conn.prepare("SELECT * FROM accounts").all(), accounts);
  assert.deepEqual(
    conn.prepare("SELECT hash,accountId,expires,touched FROM sessions").all(),
    sessions,
  );
  assert.equal(
    conn.prepare("SELECT accessRole FROM sessions").get()?.accessRole,
    "admin",
  );
  assert.equal(
    conn.prepare("SELECT count(*) AS n FROM collaborators").get()?.n,
    1,
  );
  assert.equal(
    conn.prepare("SELECT count(*) AS n FROM account_roles").get()?.n,
    2,
  );
  migrateAccessRoles(conn);
  assert.equal(conn.prepare("PRAGMA user_version").get()?.user_version, 3);
  assert.deepEqual(conn.prepare("PRAGMA foreign_key_check").all(), []);
  conn.close();
});

test("duas despromoções concorrentes não eliminam o último administrador ativo", async () => {
  const second = await create(304, "admin");
  const id = second.collaborator!.id;
  db().prepare("UPDATE accounts SET mustChange=0 WHERE id=?").run(id);
  const actors = [admin(), accountView(id, "admin")!] as AccountView[];
  const outcomes = await Promise.allSettled(
    actors.map((actor) =>
      manageCollaborator(
        actor,
        {
          action: "update",
          id: actor.id,
          collaborator: { ...collaboratorView(actor.id)!, role: "supervisor" },
        },
        async () => accountView(actor.id, "admin")!,
      ),
    ),
  );
  assert.equal(
    outcomes.filter((value) => value.status === "fulfilled").length,
    1,
  );
  assert.equal(
    db()
      .prepare(
        "SELECT count(*) AS n FROM account_roles WHERE role='admin' AND status='ativo'",
      )
      .get()?.n,
    1,
  );
  audit("teste", "validacao_concluida", "isolado");
});
