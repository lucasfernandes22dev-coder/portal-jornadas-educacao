import { test } from "node:test";
import assert from "node:assert/strict";
import { formationHref } from "../src/data/formations";
import { jornadasContent } from "../src/data/institutional/jornadas";
import {
  fileSummary,
  indicatorGroups,
  publishedMilestones,
  scoreText,
} from "../src/lib/jornadas-content";
import { nextTab } from "../src/lib/tabs";

test("jornadas: sem números, avaliações, fotos ou materiais até o envio oficial", () => {
  const { indicators, evaluations, gallery, materials, timeline, themes } =
    jornadasContent;
  for (const list of [
    indicators.items,
    indicators.breakdowns,
    evaluations.items,
    evaluations.testimonials,
    gallery.photos,
    materials.items,
  ])
    assert.deepEqual(list, []);
  assert.deepEqual(
    publishedMilestones(timeline.items).map((item) => item.year),
    [2024, 2025],
  );
  assert.deepEqual(
    themes.items.map((item) => formationHref(item.formationId)),
    [
      "/formacoes/sustentavel",
      "/formacoes/antirracista",
      "/formacoes/paz",
      "/formacoes/mulher",
    ],
  );
});

test("jornadas: indicadores gerais e por ano, escalas e arquivos (dados sintéticos)", () => {
  const item = { value: 1, title: "Sintético", source: "Teste" };
  assert.deepEqual(
    indicatorGroups([
      { ...item, year: 2029 },
      item,
      { ...item, year: 2030 },
    ]).map((group) => group.label),
    ["Geral", "2030", "2029"],
  );
  assert.deepEqual(indicatorGroups([]), []);
  // Escalas diferentes mantêm a unidade original, sem conversão em percentual.
  assert.equal(
    scoreText({ label: "", value: 4.6, scale: { min: 1, max: 5 } }),
    "4,6 em escala de 1 a 5",
  );
  assert.equal(
    scoreText({ label: "", value: 92, scale: { min: 0, max: 100, unit: "%" } }),
    "92%",
  );
  assert.equal(
    fileSummary({ href: "/a.pdf", type: "PDF", bytes: 14 * 1024 ** 2, pages: 31 }),
    "PDF · 14 MB · 31 páginas",
  );
  assert.equal(fileSummary({ href: "/a.pdf", type: "PDF", bytes: 2048 }), "PDF · 2 KB");
});

test("abas: setas circulam, Home e End vão aos extremos", () => {
  assert.equal(nextTab("ArrowRight", 2, 3), 0);
  assert.equal(nextTab("ArrowLeft", 0, 3), 2);
  assert.equal(nextTab("Home", 2, 3), 0);
  assert.equal(nextTab("End", 0, 3), 2);
  assert.equal(nextTab("Enter", 0, 3), undefined);
});
