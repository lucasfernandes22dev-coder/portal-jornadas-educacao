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
import { demoEvents } from "../src/data/demo";
import map from "../src/data/institutional/mapa-municipios.json";
import { sharesGre } from "../src/lib/reach-map";
import { overviewFigures } from "../src/lib/overview-figures";
import type { PortalEvent, Registration } from "../src/lib/types";

test("visão geral: inscrições ativas, formações e lugares agrupados por município", () => {
  const base = demoEvents.find((event) => event.id === "dialogos-para-a-paz")!;
  const event = (id: string, extra: Partial<PortalEvent>): PortalEvent => ({ ...base, id, ...extra });
  const events = [
    event("a", { date: "2026-03-02", city: "Cidade B", gre: "GRE 1", location: "Escola 1", modality: "Presencial" }),
    event("b", { date: "2026-03-01", city: "Cidade B", gre: "GRE 1", location: "Escola 1", modality: "Presencial" }),
    event("c", { date: "2026-04-01", city: "Cidade A", gre: "GRE 2", location: "Auditório", modality: "Presencial" }),
    event("d", { date: "2026-05-01", city: "Cidade A", gre: "GRE 2", location: "Sala virtual", modality: "Online" }),
    // Fora da lista pública: não conta.
    event("encontro-de-saberes", { city: "Cidade Z" }),
  ];
  const registration = (eventId: string, extra: Partial<Registration> = {}): Registration => ({
    id: `${eventId}-${extra.status ?? "inscrito"}`,
    eventId,
    participantId: "p",
    activityIds: [],
    status: "inscrito",
    gre: "",
    city: "",
    school: "",
    academic: "",
    representative: "",
    nationality: "",
    gender: "",
    ...extra,
  });
  const figures = overviewFigures(events, [
    registration("a", { count: 12 }),
    registration("c"),
    registration("c", { status: "cancelado" }),
    registration("encontro-de-saberes", { count: 50 }),
  ]);
  assert.equal(figures.registrations, 13);
  assert.equal(figures.formations, 4);
  assert.equal(figures.cities, 2);
  assert.deepEqual(figures.places, [
    { name: "Cidade B", gre: "GRE 1", venues: ["Escola 1"], formations: 2 },
    { name: "Cidade A", gre: "GRE 2", venues: ["Auditório"], formations: 1 },
    { name: "On-line", gre: "", venues: [], formations: 1 },
  ]);
  assert.deepEqual(overviewFigures([], []), { registrations: 0, formations: 0, cities: 0, places: [] });
});

test("mapa de alcance: totais da planilha e municípios da mesma GRE", () => {
  assert.equal(map.municipalities.length, 223);
  assert.equal(map.municipalities.reduce((sum, { schools }) => sum + schools, 0), 603);
  assert.ok(map.municipalities.every(({ schools, path }) => schools > 0 && path.startsWith("M")));
  assert.ok(sharesGre({ gre: "3ª GRE e 8ª GRE" }, { gre: "8ª GRE" }));
  assert.ok(!sharesGre({ gre: "1ª GRE" }, { gre: "11ª GRE" }));
});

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
