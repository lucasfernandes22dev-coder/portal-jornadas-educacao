import { createHash, randomBytes } from "node:crypto";
import ExcelJS from "exceljs";
import {
  importColumns,
  type ImportCategory,
  type ImportField,
  type ImportPreview,
} from "@/lib/import-contract";
import { linkIdentity, normalizeCpf, existingPersonImportSchema, type PersonInput } from "@/lib/account-schema";
import type { AccountView, ProfessionalLink } from "@/lib/account-types";
import {
  AccessError,
  audit,
  db,
  requirePermission,
  saveLinks,
  transaction,
} from "./store";
import {
  insertPreparedPeople,
  preparePeople,
  serverPersonSchema,
} from "./participant-write";

export const IMPORT_LIMITS = {
  bytes: 5 * 1024 * 1024,
  rows: 10000,
  columns: 30,
  newAccounts: 1000,
  minutes: 15,
};
type SourceRow = {
  line: number;
  values: Partial<Record<ImportField, string>>;
  error?: string;
};
type Source = { rows: SourceRow[]; missing: string[] };
type Existing = {
  id: string;
  accountId: string;
  role: string;
  name: string;
  cpf: string;
  email: string;
  phone: string;
  academic: string;
  nationality: string;
  gender: string;
};
type Plan = {
  people: PersonInput[];
  additions: {
    personId: string;
    accountId: string;
    links: PersonInput["links"];
  }[];
  preview: Omit<ImportPreview, "token">;
  fingerprint: string;
};
type Cached = {
  actorId: string;
  expires: number;
  source: Source;
  plan: Plan;
  busy: boolean;
};
const memory = globalThis as typeof globalThis & {
  importPreviews?: Map<string, Cached>;
};
const cache: Map<string, Cached> = (memory.importPreviews ||= new Map<string, Cached>());
const normalizeHeader = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const aliases: Record<string, ImportField> = Object.fromEntries(
  importColumns.map((column) => [normalizeHeader(column.label), column.key]),
);
Object.assign(aliases, {
  nome: "name",
  email: "email",
  matricula: "enrollment",
  cidade: "city",
  inep: "inep",
  formacao: "academic",
  representacao: "representative",
  componente: "curricular",
});

function parseCsv(text: string): { line: number; cells: string[] }[] {
  const separator = text.split(/\r?\n/, 1)[0].includes(";") ? ";" : ",";
  const rows = [];
  let cells: string[] = [],
    cell = "",
    quoted = false,
    line = 1,
    start = 1;
  for (let index = 0; index < text.length; index++) {
    const ch = text[index];
    if (ch === '"') {
      if (quoted && text[index + 1] === '"') {
        cell += '"';
        index++;
      } else quoted = !quoted;
    } else if (ch === separator && !quoted) {
      cells.push(cell);
      cell = "";
    } else if ((ch === "\r" || ch === "\n") && !quoted) {
      if (ch === "\r" && text[index + 1] === "\n") index++;
      cells.push(cell);
      if (cells.some((value) => value.trim()))
        rows.push({ line: start, cells });
      cells = [];
      cell = "";
      line++;
      start = line;
    } else {
      cell += ch;
      if (ch === "\n") line++;
    }
  }
  if (quoted) throw new AccessError("CSV com aspas não fechadas.");
  cells.push(cell);
  if (cells.some((value) => value.trim())) rows.push({ line: start, cells });
  return rows;
}
function inspectZip(data: Buffer) {
  let entries = 0,
    total = 0;
  for (let index = 0; index < data.length - 46; index++) {
    if (data.readUInt32LE(index) !== 0x02014b50) continue;
    const size = data.readUInt32LE(index + 24);
    total += size;
    entries++;
    if (size > 32_000_000 || total > 50_000_000 || entries > 500)
      throw new AccessError("Planilha excede os limites de leitura.");
    index +=
      45 +
      data.readUInt16LE(index + 28) +
      data.readUInt16LE(index + 30) +
      data.readUInt16LE(index + 32);
  }
  if (!entries) throw new AccessError("Arquivo XLSX inválido.");
}
export async function readImportFile(file: File): Promise<Source> {
  if (file.size > IMPORT_LIMITS.bytes)
    throw new AccessError("Use um arquivo de até 5 MB.", 413);
  const data = Buffer.from(await file.arrayBuffer());
  let rows: { line: number; cells: string[]; error?: string }[];
  if (file.name.toLowerCase().endsWith(".csv"))
    rows = parseCsv(data.toString("utf8").replace(/^\uFEFF/, ""));
  else if (file.name.toLowerCase().endsWith(".xlsx")) {
    inspectZip(data);
    const workbook = new ExcelJS.Workbook();
    try {
      await workbook.xlsx.load(
        data as unknown as Parameters<typeof workbook.xlsx.load>[0],
      );
    } catch {
      throw new AccessError("Não foi possível abrir o arquivo XLSX.");
    }
    const sheet =
      workbook.getWorksheet("Participantes") || workbook.worksheets[0];
    if (!sheet) throw new AccessError("Planilha vazia.");
    if (
      sheet.rowCount > IMPORT_LIMITS.rows + 1 ||
      sheet.columnCount > IMPORT_LIMITS.columns
    )
      throw new AccessError("Limite de 10.000 linhas e 30 colunas.");
    rows = [];
    sheet.eachRow((row, line) => {
      const cells: string[] = [];
      let error = "";
      for (let column = 1; column <= sheet.columnCount; column++) {
        const cell = row.getCell(column);
        if (
          cell.type === ExcelJS.ValueType.Formula ||
          cell.type === ExcelJS.ValueType.Error
        )
          error =
            "Remova fórmulas e erros de células antes de importar esta linha.";
        cells.push(cell.text);
      }
      if (cells.some((value) => value.trim()))
        rows.push({ line, cells, error });
    });
  } else throw new AccessError("Selecione CSV UTF-8 ou Excel .xlsx.");
  if (rows.length < 2 || rows.length > IMPORT_LIMITS.rows + 1)
    throw new AccessError(
      "Use um cabeçalho e de 1 a 10.000 linhas preenchidas.",
    );
  const header = rows.shift()!;
  if (header.cells.length > IMPORT_LIMITS.columns || header.error)
    throw new AccessError("Cabeçalho inválido ou com mais de 30 colunas.");
  const fields = header.cells.map((cell) => aliases[normalizeHeader(cell)]);
  const recognized = fields.filter(Boolean);
  if (new Set(recognized).size !== recognized.length)
    throw new AccessError("Há colunas repetidas no cabeçalho.");
  const missing = importColumns
    .filter((column) => column.required && !fields.includes(column.key))
    .map((column) => column.label);
  return {
    missing,
    rows: rows.map((row) => ({
      line: row.line,
      error: row.error,
      values: Object.fromEntries(
        fields.flatMap((key, index) =>
          key ? [[key, (row.cells[index] || "").trim()]] : [],
        ),
      ),
    })),
  };
}
function input(row: SourceRow) {
  const value = row.values;
  return {
    name: value.name || "",
    cpf: value.cpf || "",
    email: value.email || "",
    phone: value.phone || "",
    academic: value.academic || "",
    nationality: value.nationality || "",
    gender: value.gender || "",
    links: [
      {
        id: "",
        enrollment: value.enrollment || "",
        inep: value.inep || "",
        gre: value.gre || "",
        city: value.city || "",
        school: value.school || "",
        function: value.function || "",
        curricular: value.curricular || "",
        representative: value.representative || "",
      },
    ],
  };
}
const equal = (a: string, b: string) =>
  a.trim().toLocaleLowerCase("pt-BR") === b.trim().toLocaleLowerCase("pt-BR");
function personalConflict(
  person: PersonInput,
  old: Pick<
    Existing,
    "name" | "email" | "phone" | "academic" | "nationality" | "gender"
  >,
) {
  return (
    ["name", "email", "phone", "academic", "nationality", "gender"] as const
  ).some((key) => person[key] && !equal(person[key], old[key]));
}
function linkConflict(
  link: PersonInput["links"][number],
  old: ProfessionalLink | PersonInput["links"][number],
) {
  return (
    [
      "inep",
      "gre",
      "city",
      "school",
      "function",
      "curricular",
      "representative",
    ] as const
  ).some((key) => link[key] && !equal(link[key], old[key] || ""));
}
export function classifyImport(source: Source): Plan {
  const existing = db()
    .prepare(
      "SELECT p.*,a.id AS accountId,CASE WHEN EXISTS(SELECT 1 FROM account_roles r WHERE r.accountId=a.id AND r.role='participante') THEN 'participante' ELSE 'colaborador' END AS role FROM people p JOIN accounts a ON a.personId=p.id",
    )
    .all() as Existing[];
  const byCpf = new Map(existing.map((person) => [person.cpf, person]));
  const byPerson = new Map<string, ProfessionalLink[]>();
  for (const link of db()
    .prepare("SELECT * FROM links")
    .all() as ProfessionalLink[]) {
    const list = byPerson.get(link.personId) || [];
    list.push(link);
    byPerson.set(link.personId, list);
  }
  const groups = new Map<string, PersonInput>();
  const additions = new Map<string, Plan["additions"][number]>();
  const seenExisting = new Set<string>();
  const counts: ImportPreview["counts"] = {
    novo: 0,
    existente: 0,
    vinculo: 0,
    duplicado: 0,
    inconsistente: 0,
  };
  const rows: ImportPreview["rows"] = [];
  const schema = serverPersonSchema();
  for (const row of source.rows) {
    const candidate = input(row);
    const parsed = (byCpf.has(normalizeCpf(candidate.cpf)) ? existingPersonImportSchema : schema).safeParse(candidate);
    let category: ImportCategory = "inconsistente",
      reason = "";
    if (row.error) reason = row.error;
    else if (!parsed.success)
      reason = parsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ");
    else {
      const person = parsed.data,
        link = person.links[0],
        key = linkIdentity(link);
      const old = byCpf.get(person.cpf),
        group = groups.get(person.cpf);
      if (old && old.role !== "participante")
        reason =
          "CPF de colaborador sem cadastro participante. Habilite o cadastro institucional individualmente pela administração.";
      else if (
        (old && personalConflict(person, old)) ||
        (group && personalConflict(person, group))
      )
        reason =
          "Mesmo CPF com dados pessoais divergentes. Revise o cadastro; nada será sobrescrito.";
      else {
        const oldLink = (old ? byPerson.get(old.id) || [] : []).find(
          (item) => linkIdentity(item) === key,
        );
        const pending = old ? additions.get(old.id)?.links : group?.links;
        const duplicate = pending?.find((item) => linkIdentity(item) === key);
        if (oldLink) {
          if (linkConflict(link, oldLink))
            reason =
              "Vínculo já existente com informações divergentes. Regularize pela edição administrativa.";
          else {
            const identity = JSON.stringify([person.cpf, key]);
            category = seenExisting.has(identity) ? "duplicado" : "existente";
            reason = category === "duplicado"
              ? "Linha repete pessoa e vínculo já recebidos neste arquivo."
              : "Cadastro e vínculo já existentes. Nenhuma alteração.";
            seenExisting.add(identity);
          }
        } else if (duplicate) {
          if (linkConflict(link, duplicate))
            reason = "Vínculo repetido no arquivo com informações divergentes.";
          else {
            category = "duplicado";
            reason =
              "Linha repete pessoa e vínculo já recebidos neste arquivo.";
          }
        } else if (
          (pending?.length || 0) +
            (old ? byPerson.get(old.id)?.length || 0 : 0) >=
          50
        )
          reason = "Limite de 50 vínculos por pessoa.";
        else if (old) {
          const addition = additions.get(old.id) || {
            personId: old.id,
            accountId: old.accountId,
            links: [],
          };
          addition.links.push(link);
          additions.set(old.id, addition);
          category = "vinculo";
          reason =
            "Novo vínculo em conta existente, sem alterar cadastro ou senha.";
        } else if (group) {
          group.links.push(link);
          category = "vinculo";
          reason = "Vínculo adicional da mesma pessoa, em uma única conta.";
        } else {
          groups.set(person.cpf, person);
          category = "novo";
          reason = "Nova conta com alteração obrigatória da senha inicial.";
        }
      }
    }
    counts[category]++;
    rows.push({
      line: row.line,
      name: row.values.name || "",
      cpf: row.values.cpf || "",
      category,
      reason,
    });
  }
  const people = [...groups.values()],
    newLinks = [...additions.values()];
  const issues = [
    ...source.missing.map((column) => ({
      line: 1,
      reason: `Coluna obrigatória ausente: ${column}.`,
    })),
    ...rows
      .filter(
        (row) =>
          row.category === "inconsistente" || row.category === "duplicado",
      )
      .map(({ line, reason }) => ({ line, reason })),
  ];
  const tooMany = people.length > IMPORT_LIMITS.newAccounts;
  const preview = {
    totalRows: source.rows.length,
    counts,
    rows,
    issues,
    canImport:
      !source.missing.length &&
      !tooMany &&
      (people.length > 0 || newLinks.length > 0),
    notice: tooMany
      ? "Divida o arquivo em lotes de até 1.000 novas contas por confirmação. A prévia aceita até 10.000 linhas."
      : "Categorias de linhas são exclusivas e somam o total. Novos cadastros contam CPFs únicos; vínculos adicionais não criam outra conta. Duplicidades, conflitos e registros existentes não são gravados.",
  };
  const fingerprint = createHash("sha256")
    .update(JSON.stringify({ people, additions: newLinks, counts, issues }))
    .digest("hex");
  return { people, additions: newLinks, preview, fingerprint };
}
function prune() {
  for (const [token, item] of cache)
    if (item.expires < Date.now() && !item.busy) cache.delete(token);
}
export async function previewFile(
  file: File,
  actor: AccountView,
): Promise<ImportPreview> {
  requirePermission(actor, "participants:import");
  prune();
  // Uma nova prévia substitui a anterior desta conta, sem gravar dados no banco.
  for (const [token, item] of cache)
    if (item.actorId === actor.id && !item.busy) cache.delete(token);
  if (cache.size >= 8)
    throw new AccessError(
      "Há muitas prévias abertas. Aguarde a expiração e tente novamente.",
      429,
    );
  const source = await readImportFile(file),
    plan = classifyImport(source),
    token = randomBytes(32).toString("base64url");
  cache.set(token, {
    actorId: actor.id,
    expires: Date.now() + IMPORT_LIMITS.minutes * 60000,
    source,
    plan,
    busy: false,
  });
  return { token, ...plan.preview };
}
function ownPreview(token: string, actor: AccountView) {
  requirePermission(actor, "participants:import");
  prune();
  const value = cache.get(token);
  if (!value || value.actorId !== actor.id || value.expires < Date.now())
    throw new AccessError(
      "Prévia expirada ou indisponível. Envie o arquivo novamente.",
      410,
    );
  return value;
}
export async function commitImport(
  token: string,
  actor: AccountView,
  reauthorize: () => Promise<AccountView>,
) {
  const value = ownPreview(token, actor);
  if (value.busy)
    throw new AccessError("Esta prévia já está sendo processada.", 409);
  if (!value.plan.preview.canImport)
    throw new AccessError("Não há um lote válido para confirmar.");
  value.busy = true;
  try {
    const prepared = await preparePeople(value.plan.people);
    const current = requirePermission(await reauthorize(), "participants:import");
    if (current.id !== actor.id)
      throw new AccessError("A sessão mudou. Envie o arquivo novamente.", 403);
    if (value.expires < Date.now())
      throw new AccessError("Prévia expirada. Envie o arquivo novamente.", 410);
    const result = transaction(() => {
      const fresh = classifyImport(value.source);
      if (fresh.fingerprint !== value.plan.fingerprint)
        throw new AccessError(
          "A base mudou desde a prévia. Envie o arquivo novamente para revisar os conflitos.",
          409,
        );
      const accounts = insertPreparedPeople(current, prepared, true);
      let linksAdded = 0;
      for (const addition of fresh.additions) {
        saveLinks(addition.personId, addition.links);
        linksAdded += addition.links.length;
        audit(
          current.id,
          "vinculos_importados",
          addition.accountId,
          `${addition.links.length} vínculo(s) adicionado(s); cadastro e senha preservados.`,
        );
      }
      return {
        accounts,
        linksAdded,
        newAccounts: accounts.length,
        message: "Registros válidos importados. Dados existentes preservados.",
      };
    });
    cache.delete(token);
    return result;
  } finally {
    value.busy = false;
  }
}
export async function inconsistencyReport(token: string, actor: AccountView) {
  const value = ownPreview(token, actor);
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Portal das Jornadas de Educação";
  const sheet = workbook.addWorksheet("Inconsistências", {
    views: [{ state: "frozen", ySplit: 1 }],
  });
  sheet.columns = [
    { header: "Linha", key: "line", width: 12 },
    { header: "Motivo", key: "reason", width: 110 },
  ];
  value.plan.preview.issues.forEach((issue) => sheet.addRow(issue));
  sheet.getRow(1).font = {
    name: "Montserrat",
    bold: true,
    color: { argb: "FFFFFFFF" },
  };
  sheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF533A91" },
  };
  sheet.eachRow((row, index) => {
    if (index > 1) row.font = { name: "Montserrat", size: 10 };
    row.alignment = { vertical: "middle", wrapText: true };
  });
  sheet.autoFilter = "A1:B1";
  return Buffer.from(await workbook.xlsx.writeBuffer());
}
