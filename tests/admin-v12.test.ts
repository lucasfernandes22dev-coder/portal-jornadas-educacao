import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import ExcelJS from "exceljs";
import { performance } from "node:perf_hooks";
import { migrateProfessionalLinks } from "../src/server/account-migrations";
import { personSchema, personUpdateSchema, validCpf } from "../src/lib/account-schema";
import { importColumns } from "../src/lib/import-contract";
import { accountView, accountRow, db, ready, listAccounts, transaction, saveLinks } from "../src/server/store";
import { previewFile, commitImport, readImportFile, inconsistencyReport } from "../src/server/participant-import";
import { serverPersonSchema } from "../src/server/participant-write";
import { verifyPassword } from "../src/server/password";

process.env.PORTAL_DB_PATH = `.local/v12-unit-${process.pid}.sqlite`;
process.env.PORTAL_TEST_MODE = "1";
before(ready);
after(() => db().close());
// Geração determinística exclusivamente sintética, sem CPFs pessoais fixos.
function cpfFor(index: number) {
  let digits = String(index).padStart(9, "0");
  for (const length of [9, 10]) {
    const sum = [...digits].reduce((total, n, i) => total + Number(n) * (length + 1 - i), 0);
    const digit = (sum * 10) % 11;
    digits += digit === 10 ? "0" : String(digit);
  }
  return digits;
}
const minimal = (index = 42) => ({ name: `Profissional Sintético ${index}`, cpf: cpfFor(index), email: `sintetico${index}@example.com`, links: [{ inep: "00000001" }] });
const actor = () => accountView("conta-admin-demo")!;
const headers = "Nome completo;CPF;E-mail;Código INEP;Matrícula funcional;GRE;Município;Escola;Função;Componente curricular;Telefone;Formação acadêmica;Nacionalidade;Gênero;Representação escolar";
function file(lines: string[]) { return new File([`${headers}\n${lines.join("\n")}`], "sinteticos.csv"); }
function row(index: number, inep = "00000001") { const p = minimal(index); return `${p.name};${p.cpf};${p.email};${inep}`; }
const snapshot = () => JSON.stringify(["people", "accounts", "links", "audit", "sessions", "portal"].map((table) => db().prepare(`SELECT * FROM ${table} ORDER BY rowid`).all()));

test("quatro obrigatórios, validação de CPF e opcionais realmente vazios", () => {
  const input = minimal();
  assert.ok(validCpf(input.cpf));
  const formatted = input.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  const parsed = personSchema.parse({ ...input, cpf: formatted });
  assert.equal(parsed.cpf, input.cpf);
  assert.equal(parsed.phone, "");
  assert.equal(parsed.academic, "");
  assert.equal(parsed.links[0].enrollment, "");
  assert.equal(parsed.links[0].school, "");
  for (const name of ["name", "cpf", "email"] as const) assert.equal(personSchema.safeParse({ ...input, [name]: "" }).success, false);
  assert.equal(personSchema.safeParse({ ...input, links: [{}] }).success, false);
  for (const change of [{ cpf: "11111111111" }, { cpf: input.cpf.slice(0, 10) + ((Number(input.cpf.at(-1)) + 1) % 10) }, { email: "invalido" }, { links: [{ inep: "123" }] }]) assert.equal(personSchema.safeParse({ ...input, ...change }).success, false);
  assert.equal(personSchema.safeParse({ ...input, cpf: "00000000000" }).success, false);
  assert.equal(serverPersonSchema().safeParse({ ...input, cpf: "00000000000" }).success, true);
  const previous = process.env.PORTAL_DB_PATH;
  process.env.PORTAL_DB_PATH = ".local/portal.sqlite";
  assert.equal(serverPersonSchema().safeParse({ ...input, cpf: "00000000000" }).success, false);
  process.env.PORTAL_DB_PATH = previous;
  assert.ok(personUpdateSchema.safeParse({ ...input, links: [{ id: "legado", enrollment: "000087" }] }).success);
});

test("migração conserva IDs e valores antigos, permite INEP sem matrícula e é idempotente", () => {
  const conn = new DatabaseSync(":memory:");
  conn.exec(`PRAGMA foreign_keys=ON; CREATE TABLE people(id TEXT PRIMARY KEY);
    INSERT INTO people VALUES('p'); CREATE TABLE links(id TEXT PRIMARY KEY,personId TEXT NOT NULL REFERENCES people(id),enrollment TEXT NOT NULL,gre TEXT NOT NULL,city TEXT NOT NULL,school TEXT NOT NULL,representative TEXT NOT NULL,UNIQUE(personId,enrollment));
    INSERT INTO links VALUES('v','p','000087','GRE Exemplo','Município Sintético','Escola Exemplo','');`);
  const old = conn.prepare("SELECT * FROM links").all();
  migrateProfessionalLinks(conn);
  assert.deepEqual(conn.prepare("SELECT id,personId,enrollment,gre,city,school,representative FROM links").all(), old);
  assert.equal(conn.prepare("SELECT inep FROM links WHERE id='v'").get()?.inep, "");
  conn.prepare("INSERT INTO links(id,personId,inep) VALUES(?,?,?)").run("v2", "p", "00000001");
  conn.prepare("INSERT INTO links(id,personId,inep) VALUES(?,?,?)").run("v3", "p", "00000002");
  assert.throws(() => conn.prepare("INSERT INTO links(id,personId,inep) VALUES(?,?,?)").run("v4", "p", "00000002"));
  const before = conn.prepare("SELECT * FROM links").all();
  migrateProfessionalLinks(conn);
  assert.deepEqual(conn.prepare("SELECT * FROM links").all(), before);
  assert.deepEqual(conn.prepare("PRAGMA foreign_key_check").all(), []);
  assert.equal(conn.prepare("PRAGMA user_version").get()?.user_version, 2);
  conn.close();
});

test("prévia classifica linhas exclusivas sem gravar, confirma válidas e não reutiliza token", async () => {
  const before = snapshot();
  const preview = await previewFile(file([row(101), row(101, "00000002"), row(101), "Inválido;123;erro;1"]), actor());
  assert.equal(snapshot(), before);
  assert.equal(preview.totalRows, 4);
  assert.deepEqual(preview.counts, { novo: 1, existente: 0, vinculo: 1, duplicado: 1, inconsistente: 1 });
  assert.equal(preview.issues[0].line, 4);
  await assert.rejects(commitImport(preview.token, actor(), async () => ({ ...actor(), id: "sessao-alterada" })), /sessão mudou/);
  assert.equal(snapshot(), before);
  const report = new ExcelJS.Workbook();
  await report.xlsx.load(await inconsistencyReport(preview.token, actor()) as never);
  assert.equal(report.worksheets[0].getCell("A2").value, 4);
  assert.match(String(report.worksheets[0].getCell("B2").value), /repete/);
  await assert.rejects(inconsistencyReport(preview.token, { ...actor(), id: "outro-admin" }), /indisponível/);
  const result = await commitImport(preview.token, actor(), async () => actor());
  assert.equal(result.newAccounts, 1);
  const created = accountView(result.accounts[0].id)!;
  assert.equal(created.links.length, 2);
  assert.equal(created.links[0].enrollment, "");
  assert.equal(created.cpf, minimal(101).cpf);
  assert.equal(created.mustChange, true);
  assert.equal(created.phone, "");
  assert.ok(await verifyPassword(result.accounts[0].password, accountRow(created.id)!.hash));
  assert.equal(listAccounts().filter((a) => a.cpf === created.cpf).length, 1);
  assert.ok(!JSON.stringify(listAccounts()).includes("scrypt$"));
  await assert.rejects(commitImport(preview.token, actor(), async () => actor()), /indisponível/);
});

test("vínculos adicionais não sobrescrevem dados, hash nem vínculos existentes; conflitos não importam", async () => {
  const old = listAccounts().find((p) => p.cpf === minimal(101).cpf)!;
  const hash = accountRow(old.id)!.hash;
  const links = old.links;
  const before = snapshot();
  const preview = await previewFile(file([row(101), row(101), row(101, "00000003"), `Divergente;${old.cpf};${old.email};00000004`]), actor());
  assert.equal(snapshot(), before);
  assert.deepEqual(preview.counts, { novo: 0, existente: 1, vinculo: 1, duplicado: 1, inconsistente: 1 });
  const result = await commitImport(preview.token, actor(), async () => actor());
  assert.equal(result.linksAdded, 1);
  assert.equal(result.newAccounts, 0);
  const updated = accountView(old.id)!;
  assert.equal(updated.name, old.name);
  assert.equal(accountRow(old.id)!.hash, hash);
  assert.equal(updated.links.length, 3);
  for (const link of links) assert.deepEqual(updated.links.find((l) => l.id === link.id), link);
  assert.equal(db().prepare("SELECT count(*) AS n FROM audit WHERE target=? AND action='vinculos_importados'").get(old.id)?.n, 1);
  transaction(() => saveLinks(old.personId, [{ ...updated.links[0], function: "Docente Exemplo" }]));
  assert.equal(accountView(old.id)!.links.length, 3, "omitir vínculo na edição não o exclui");
});

test("base alterada após prévia provoca conflito atômico; token é vinculado ao administrador", async () => {
  const preview = await previewFile(file([row(102)]), actor());
  await assert.rejects(commitImport(preview.token, { ...actor(), id: "outro" }, async () => actor()), /indisponível/);
  db().prepare("INSERT INTO people VALUES(?,?,?,?,?,?,?,?)").run("concorrente", minimal(102).cpf, "Concorrente", "concorrente@example.com", "", "", "", "");
  db().prepare("INSERT INTO accounts SELECT 'conta-concorrente','concorrente',role,status,hash,mustChange,confirmed,lastAccess,createdAt,updatedAt,lastReset FROM accounts WHERE id='conta-participante-demo'").run();
  db().prepare("INSERT INTO account_roles VALUES('conta-concorrente','participante','ativo')").run();
  const before = snapshot();
  await assert.rejects(commitImport(preview.token, actor(), async () => actor()), /base mudou/);
  assert.equal(snapshot(), before);
});

test("CPF legado inválido recebe vínculo sem revalidar cadastro antigo nem inventar INEP", async () => {
  const legacy = accountView("conta-participante-demo")!;
  const old = accountRow(legacy.id)!;
  const previous = process.env.PORTAL_TEST_MODE;
  process.env.PORTAL_TEST_MODE = "0";
  try {
    const preview = await previewFile(file([`${legacy.name};${legacy.cpf};${legacy.email};00000099`]), actor());
    assert.equal(preview.counts.vinculo, 1);
    await commitImport(preview.token, actor(), async () => actor());
    assert.deepEqual(accountRow(legacy.id), old);
    assert.equal(accountView(legacy.id)!.links.find((l) => l.id === legacy.links[0].id)!.inep, "");
  } finally { process.env.PORTAL_TEST_MODE = previous; }
});

test("colunas e campos obrigatórios ausentes, formatos inválidos, CSV com acentos e linhas físicas", async () => {
  for (const column of importColumns.filter((c) => c.required)) {
    const others = importColumns.filter((c) => c.key !== column.key);
    const preview = await previewFile(new File([`${others.map((c) => c.label).join(";")}\n${others.map((c) => c.key === "name" ? "Sintético" : c.key === "cpf" ? cpfFor(103) : c.key === "email" ? "s@example.com" : c.key === "inep" ? "00000001" : "").join(";")}`], "ausente.csv"), actor());
    assert.equal(preview.canImport, false);
    assert.match(preview.issues[0].reason, /Coluna obrigatória ausente/);
  }
  const preview = await previewFile(file([`"Profissional\nSintético Áç";${cpfFor(104)};s104@example.com;00000001`, "Inválido;123;errado;123"]), actor());
  assert.equal(preview.rows[0].name, "Profissional\nSintético Áç");
  assert.equal(preview.rows[1].line, 4);
  assert.equal(preview.counts.inconsistente, 1);
  await assert.rejects(readImportFile(new File([`${headers}\n"aberta`], "aspas.csv")), /aspas/);
});

test("modelo XLSX funcional, quatro cabeçalhos destacados, texto até linha 10001 e leitura de fórmulas segura", async () => {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile("src/assets/templates/MODELO_CADASTRO_PARTICIPANTES.xlsx");
  assert.deepEqual(workbook.worksheets.map((s) => s.name), ["Participantes", "Instruções"]);
  const sheet = workbook.worksheets[0];
  assert.deepEqual(Array.from({ length: 15 }, (_, i) => sheet.getCell(1, i + 1).value), importColumns.map((c) => c.label));
  for (const col of ["B", "D", "E"]) assert.equal(sheet.getCell(`${col}9999`).numFmt, "@");
  assert.notDeepEqual(sheet.getCell("A1").fill, sheet.getCell("E1").fill);
  assert.equal(workbook.worksheets[1].getCell("D9").value, "00000001");
  assert.equal(workbook.worksheets[1].getCell("D10").value, "000087");
  sheet.getRow(2).values = ["Sintético Áç", cpfFor(105), "s105@example.com", "00000001", "000087"];
  sheet.getRow(3).values = [{ formula: '"Nome"', result: "Nome" }, cpfFor(106), "s106@example.com", "00000001"];
  const preview = await previewFile(new File([Buffer.from(await workbook.xlsx.writeBuffer())], "modelo.xlsx"), actor());
  assert.equal(preview.counts.novo, 1);
  assert.equal(preview.counts.inconsistente, 1);
  assert.match(preview.issues[0].reason, /fórmulas/);
  const result = await commitImport(preview.token, actor(), async () => actor());
  const person = accountView(result.accounts[0].id)!;
  assert.equal(person.name, "Sintético Áç");
  assert.equal(person.links[0].inep, "00000001");
  assert.equal(person.links[0].enrollment, "000087");
});

test("prévia de 10000 linhas sintéticas tem contagens exatas e limite explícito de confirmação", async () => {
  const before = snapshot();
  const start = performance.now();
  const preview = await previewFile(file(Array.from({ length: 10000 }, (_, i) => row(10000 + i))), actor());
  const elapsed = performance.now() - start;
  assert.equal(preview.totalRows, 10000);
  assert.equal(preview.counts.novo, 10000);
  assert.equal(Object.values(preview.counts).reduce((sum, count) => sum + count, 0), 10000);
  assert.equal(preview.canImport, false);
  assert.match(preview.notice, /1.000/);
  assert.equal(snapshot(), before);
  assert.ok(elapsed < 15000, `${elapsed.toFixed(0)} ms`);
  console.log(`Prévia de 10.000 linhas sintéticas: ${elapsed.toFixed(0)} ms; nenhuma gravação.`);
});

test("base isolada com 10000 contas sintéticas mantém listagem e identificação de existentes eficientes", async () => {
  transaction(() => {
    const person = db().prepare("INSERT INTO people VALUES(?,?,?,?,?,?,?,?)");
    const account = db().prepare("INSERT INTO accounts SELECT ?,?,role,status,hash,mustChange,confirmed,lastAccess,createdAt,updatedAt,lastReset FROM accounts WHERE id='conta-participante-demo'");
    const link = db().prepare("INSERT INTO links(id,personId,inep) VALUES(?,?,?)");
    for (let i = 10000; i < 20000; i++) {
      const data = minimal(i), id = `sintetico-${i}`;
      person.run(id, data.cpf, data.name, data.email, "", "", "", "");
      account.run(`conta-${id}`, id);
      db().prepare("INSERT INTO account_roles VALUES(?,'participante','ativo')").run(`conta-${id}`);
      link.run(`vinculo-${id}`, id, "00000001");
    }
  });
  const before = snapshot();
  const startList = performance.now();
  const accounts = listAccounts();
  const listMs = performance.now() - startList;
  assert.equal(accounts.filter((a) => a.personId.startsWith("sintetico-")).length, 10000);
  const startPreview = performance.now();
  const preview = await previewFile(file(Array.from({ length: 10000 }, (_, i) => row(10000 + i))), actor());
  const previewMs = performance.now() - startPreview;
  assert.equal(preview.counts.existente, 10000);
  assert.equal(preview.canImport, false);
  assert.equal(snapshot(), before);
  assert.ok(listMs < 10000 && previewMs < 15000);
  console.log(`Base de 10.000 contas sintéticas: listagem ${listMs.toFixed(0)} ms; prévia ${previewMs.toFixed(0)} ms; sem sobrescrita.`);
});
