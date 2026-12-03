import { personSchema } from "@/lib/account-schema";
import { academicOptions, representativeOptions } from "@/data/demo";
import { AccessError, db } from "./store";
import ExcelJS from "exceljs";

function csv(text: string): string[][] {
  const separator = text.split(/\r?\n/, 1)[0].includes(";") ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [],
    cell = "",
    quote = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (quote && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else quote = !quote;
    } else if (ch === separator && !quote) {
      row.push(cell);
      cell = "";
    } else if ((ch === "\n" || ch === "\r") && !quote) {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (quote) throw new AccessError("CSV com aspas não fechadas.");
  row.push(cell);
  if (row.some(Boolean)) rows.push(row);
  return rows;
}
function inspectZip(data: Buffer) {
  let entries = 0,
    total = 0;
  for (let i = 0; i < data.length - 46; i++)
    if (data.readUInt32LE(i) === 0x02014b50) {
      const size = data.readUInt32LE(i + 24);
      total += size;
      entries++;
      if (size > 8_000_000 || total > 15_000_000 || entries > 500)
        throw new AccessError("Planilha excede os limites de leitura local.");
      i +=
        45 +
        data.readUInt16LE(i + 28) +
        data.readUInt16LE(i + 30) +
        data.readUInt16LE(i + 32);
    }
  if (!entries) throw new AccessError("Arquivo XLSX inválido.");
}
export async function previewFile(file: File) {
  if (file.size > 512000)
    throw new AccessError("Use um arquivo de até 500 KB.", 413);
  const data = Buffer.from(await file.arrayBuffer());
  let rows: string[][];
  if (file.name.toLowerCase().endsWith(".csv"))
    rows = csv(data.toString("utf8").replace(/^\uFEFF/, ""));
  else if (file.name.toLowerCase().endsWith(".xlsx")) {
    inspectZip(data);
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(data as unknown as Parameters<typeof wb.xlsx.load>[0]);
    const sheet = wb.worksheets[0];
    if (!sheet) throw new AccessError("Planilha vazia.");
    if (sheet.rowCount > 101 || sheet.columnCount > 20)
      throw new AccessError("Limite de 100 linhas e 20 colunas.");
    rows = [];
    sheet.eachRow((row) => {
      const cells: string[] = [];
      row.eachCell({ includeEmpty: true }, (cell) => {
        if (cell.type === ExcelJS.ValueType.Formula)
          throw new AccessError("Remova fórmulas antes de importar.");
        cells.push(cell.text);
      });
      rows.push(cells);
    });
  } else throw new AccessError("Selecione CSV UTF-8 ou Excel .xlsx.");
  if (rows.length < 2 || rows.length > 101)
    throw new AccessError(
      "Use cabeçalho e até 100 linhas de profissionais fictícios.",
    );
  const headers = rows.shift()!.map((h) =>
    h
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim(),
  );
  for (const key of [
    "nome",
    "cpf",
    "email",
    "matricula",
    "gre",
    "cidade",
    "escola",
  ])
    if (!headers.includes(key))
      throw new AccessError(`Coluna obrigatória ausente: ${key}.`);
  const groups = new Map<string, Record<string, unknown>>();
  for (const [index, row] of rows.entries()) {
    const r = Object.fromEntries(
      headers.map((h, i) => [h, (row[i] || "").trim()]),
    );
    if (!r.cpf) throw new AccessError(`Linha ${index + 2}: CPF ausente.`);
    const item = {
      name: r.nome,
      cpf: r.cpf,
      email: r.email,
      phone: r.telefone || "(00) 00000-0000",
      academic: r.formacao || academicOptions[0],
      nationality: r.nacionalidade || "",
      gender: r.genero || "",
      links: [
        {
          enrollment: r.matricula,
          gre: r.gre,
          city: r.cidade,
          school: r.escola,
          representative: r.representacao || representativeOptions[0],
        },
      ],
    };
    const result = personSchema.safeParse(item);
    if (!result.success)
      throw new AccessError(
        `Linha ${index + 2}: ${result.error.issues[0]?.message || "dados inválidos"}`,
      );
    const existing = groups.get(result.data.cpf);
    if (existing) {
      if (existing.name !== item.name || existing.email !== item.email)
        throw new AccessError(
          `Linha ${index + 2}: mesmo CPF com dados pessoais divergentes.`,
        );
      (existing.links as unknown[]).push(...item.links);
    } else groups.set(result.data.cpf, result.data);
  }
  const people = [...groups.values()].map((p) => personSchema.parse(p));
  if (people.length > 50)
    throw new AccessError("Importe até 50 pessoas por vez.");
  for (const p of people)
    if (db().prepare("SELECT id FROM people WHERE cpf=?").get(p.cpf))
      throw new AccessError(
        "A base contém CPF já cadastrado. Use a edição individual; a importação não sobrescreve contas.",
      );
  return people;
}
