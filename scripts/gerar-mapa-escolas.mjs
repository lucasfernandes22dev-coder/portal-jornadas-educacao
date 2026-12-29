/**
 * Gera os dados do Mapa de Alcance (src/data/institutional/mapa-municipios.json) a partir da planilha de
 * escolas e da malha municipal pública do IBGE. Rodar de novo sempre que a planilha mudar:
 *
 *   node scripts/gerar-mapa-escolas.mjs ["caminho/da/planilha.xlsx"]
 *
 * Colunas esperadas: GRE, Código do Município (IBGE), Município, INEP, Escola.
 */
import { writeFile } from "node:fs/promises";
import ExcelJS from "exceljs";

const source = process.argv[2] ?? "Dados das Formações/Planilha - Escolas da Paraiba.xlsx";
const output = "src/data/institutional";
const meshUrl =
  "https://servicodados.ibge.gov.br/api/v3/malhas/estados/25?intrarregiao=municipio&qualidade=intermediaria&formato=application/vnd.geo+json";
const expected = ["GRE", "Código do Município", "Município", "INEP", "Escola"];
/** Largura do desenho; coordenadas inteiras mantêm as divisas vizinhas coincidentes. */
const WIDTH = 10000;

const workbook = new ExcelJS.Workbook();
await workbook.xlsx.readFile(source);
const rows = [];
workbook.worksheets[0].eachRow((row) => {
  const cells = expected.map((_, i) => String(row.getCell(i + 1).text ?? "").replace(/\s+/g, " ").trim());
  if (cells.some(Boolean)) rows.push(cells);
});
const header = rows.shift();
if (JSON.stringify(header) !== JSON.stringify(expected))
  throw new Error(`Colunas inesperadas: ${header?.join(", ")}`);

const cities = new Map();
const ineps = new Set();
for (const [gre, code, name, inep, school] of rows) {
  if (!gre || !code || !name || !inep || !school)
    throw new Error(`Linha incompleta: ${[gre, code, name, inep, school].join(" | ")}`);
  if (ineps.has(inep)) throw new Error(`INEP repetido: ${inep}`);
  ineps.add(inep);
  const city = cities.get(code) ?? { name, gres: new Set(), schools: 0 };
  city.gres.add(gre.replace(/^0/, ""));
  city.schools += 1;
  cities.set(code, city);
}

const response = await fetch(meshUrl);
if (!response.ok) throw new Error(`Malha do IBGE indisponível: ${response.status}`);
const { features } = await response.json();
const ringsOf = ({ type, coordinates }) => (type === "Polygon" ? coordinates : coordinates.flat());
const points = features.flatMap(({ geometry }) => ringsOf(geometry).flat());
const range = (axis) => {
  const values = points.map((point) => point[axis]);
  return [Math.min(...values), Math.max(...values)];
};
const [west, east] = range(0);
const [south, north] = range(1);
// Projeção simples, com a longitude corrigida pela latitude média do estado.
const squeeze = Math.cos((((south + north) / 2) * Math.PI) / 180);
const scale = WIDTH / ((east - west) * squeeze);
const project = ([lon, lat]) => [
  Math.round((lon - west) * squeeze * scale),
  Math.round((north - lat) * scale),
];

const codes = new Set(features.map(({ properties }) => properties.codarea));
const unknown = [...cities.keys()].filter((code) => !codes.has(code));
if (unknown.length) throw new Error(`Códigos fora da Paraíba: ${unknown.join(", ")}`);

const compare = (a, b) => a.localeCompare(b, "pt-BR");
const municipalities = features
  .map(({ properties, geometry }) => {
    const id = properties.codarea;
    const city = cities.get(id);
    // Município sem escola continuaria no mapa, mas o nome só existe na planilha.
    if (!city) throw new Error(`Município sem escolas na planilha: ${id}`);
    const rings = ringsOf(geometry).map((ring) => ring.map(project));
    const path = rings
      .map((ring) => {
        let [x, y] = ring[0];
        const steps = ring.slice(1, -1).flatMap(([nextX, nextY]) => {
          const step = [nextX - x, nextY - y];
          [x, y] = [nextX, nextY];
          return step[0] || step[1] ? [step.join(" ")] : [];
        });
        return `M${ring[0].join(" ")}l${steps.join(" ")}z`;
      })
      .join("")
      .replaceAll(" -", "-");
    return {
      id,
      name: city.name,
      gre: [...city.gres].sort(compare).join(" e "),
      schools: city.schools,
      path,
    };
  })
  .sort((a, b) => compare(a.name, b.name));

const map = {
  width: WIDTH,
  height: Math.round((north - south) * scale),
  gres: new Set(rows.map(([gre]) => gre)).size,
  municipalities,
};
await writeFile(`${output}/mapa-municipios.json`, `${JSON.stringify(map)}\n`);
console.log(`${ineps.size} escolas em ${municipalities.length} municípios e ${map.gres} GREs.`);
for (const { name, gre } of municipalities.filter(({ gre }) => gre.includes(" e ")))
  console.warn(`Conferir: ${name} aparece em mais de uma GRE (${gre}).`);
