import { test } from "node:test";
import assert from "node:assert/strict";
import {
  categories,
  categoryOf,
  formationHref,
  formationIds,
  publicFormations,
  themes,
} from "../src/data/formations";
import { demoEvents } from "../src/data/demo";
import { openEvents } from "../src/lib/highlights";
import {
  byYear,
  filledSections,
  institutionalContent,
} from "../src/lib/institutional";
import {
  categoryContent,
  formationContent,
  formationProfile,
} from "../src/data/institutional";
import {
  editionEvaluations,
  editionFacts,
  editionIndicators,
  galleryEditions,
  profileMaterials,
  publishedEditions,
  type Edition,
} from "../src/lib/formation-content";
import { materialGroups, scoreText, scoreValue } from "../src/lib/jornadas-content";
import { readFileSync } from "node:fs";
import { InstitutionalSections } from "../src/components/institutional-sections";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { contrast, readableOn } from "../src/lib/journeys/identity";
import { newDraft, originalPalettes } from "../src/lib/journeys/model";
import { journeyDraftSchema } from "../src/lib/journeys/schema";
import { registrationHref, safeReturnPath, withReturnPath } from "../src/lib/return-path";
import type { PortalEvent, Registration } from "../src/lib/types";

test("catálogo: cada formação tem uma entrada, categoria existente e edição válida", () => {
  assert.deepEqual(
    themes.map((item) => item.id),
    [...formationIds],
  );
  for (const category of categories)
    assert.ok(themes.some((item) => item.categoryId === category.id));
  for (const id of formationIds) {
    assert.ok(categoryOf(id));
    const draft = newDraft(`rascunho-${id}`, id);
    assert.equal(journeyDraftSchema.parse(draft).themeId, id);
    const { primary } = originalPalettes[id];
    assert.ok(contrast(primary, readableOn(primary)) >= 4.5);
  }
  // Formação sem temática definida fica na gestão, fora do catálogo público.
  assert.equal(publicFormations.length, 8);
  assert.ok(!publicFormations.some((item) => item.id === "nova-jornada"));
  assert.equal(formationHref("nova-jornada"), undefined);
  assert.equal(new Set(publicFormations.map((item) => formationHref(item.id))).size, 8);
});

const now = new Date("2027-03-10T15:00:00Z");
function live(id: string, patch: Partial<PortalEvent> = {}): PortalEvent {
  const event = {
    ...newDraft(id, "diretores"),
    title: id,
    date: "2027-09-20",
    time: "08:00",
    endTime: "17:00",
    capacity: 2,
    registrationStart: "2027-03-01",
    registrationEnd: "2027-03-31",
    ...patch,
  };
  event.journey = { ...event.journey!, publication: "published", endDate: event.date };
  return event;
}
test("abertura: somente publicados, no período de inscrição e com vagas", () => {
  const draft = live("rascunho");
  draft.journey!.publication = "draft";
  const archived = live("arquivado");
  archived.journey!.publication = "archived";
  const registrations = ["a", "b"].map((id) => ({
    id,
    eventId: "lotado",
    status: "inscrito",
    activityIds: [],
  })) as unknown as Registration[];
  const events = [
    live("encerra-depois", { date: "2027-04-01" }),
    live("encerra-antes", { registrationEnd: "2027-03-15" }),
    live("em-breve", { date: "2027-03-20", registrationStart: "2027-03-12" }),
    live("prazo-encerrado", { registrationEnd: "2027-03-09" }),
    live("encerrado-manualmente", { closed: true }),
    live("lotado"),
    draft,
    archived,
  ];
  // A data de realização não define a seleção nem a ordem.
  assert.deepEqual(
    openEvents(events, registrations, now).map((event) => event.id),
    ["encerra-antes", "encerra-depois"],
  );
  assert.deepEqual(openEvents([draft, archived], [], now), []);
  // O exemplo histórico oculto da agenda também não aparece.
  assert.ok(
    !openEvents(demoEvents, [], now).some((event) => event.id === "encontro-de-saberes"),
  );
});

test("conteúdo institucional: nada é publicado enquanto a equipe não fornecer", () => {
  for (const content of [
    categoryContent("liderancas"),
    categoryContent("talk-learn"),
    ...formationIds.map(formationContent),
  ]) {
    assert.deepEqual(filledSections(content), []);
    assert.equal(
      renderToStaticMarkup(createElement(InstitutionalSections, { content })),
      "",
    );
  }
});
test("conteúdo institucional: exibe somente os blocos preenchidos, por ano", () => {
  const content = institutionalContent({
    about: "Texto sintético de teste",
    history: "   ",
    participation: [
      { year: 2030, scope: "GRE", name: "GRE Sintética", participants: 1234 },
    ],
    editions: [
      { year: 2029, title: "Edição A", summary: "Resumo A" },
      { year: 2030, title: "Edição B", summary: "Resumo B" },
    ],
  });
  assert.deepEqual(
    filledSections(content).map((section) => section.id),
    ["sobre", "participacao", "edicoes"],
  );
  assert.deepEqual(byYear(content.editions).map((group) => group.year), [2030, 2029]);
  const html = renderToStaticMarkup(
    createElement(InstitutionalSections, { content, idPrefix: "teste-" }),
  );
  assert.match(html, /id="teste-sobre"/);
  assert.match(html, /1\.234/);
  assert.doesNotMatch(html, /Fotografias|Cartilhas|Histórico e origem/);
});

test("Escola Sustentável: edições de 2024 e 2026, avaliação só em 2026, com cartilha e fotos existentes", () => {
  const profile = formationProfile("sustentavel")!;
  const editions = publishedEditions(profile.editions);
  assert.deepEqual(editions.map((item) => item.year), [2026, 2024]);
  const [current, first] = editions;
  assert.deepEqual(editionFacts(current), []);
  assert.deepEqual(editionIndicators(current), []);
  // Respondentes não viram inscritos nem credenciados.
  const [{ year, respondents, overall, criteria }] = editionEvaluations(current);
  assert.deepEqual([year, respondents], [2026, 383]);
  assert.deepEqual(
    [overall!, ...criteria].map((score) => [score.label, scoreText(score)]),
    [
      ["Satisfação geral do evento", "9,45 em escala de 0 a 10"],
      ["Média pedagógica", "9,46 em escala de 0 a 10"],
      ["Média logística", "9,19 em escala de 0 a 10"],
    ],
  );
  assert.equal(scoreValue({ ...overall!, value: 9.5 }), "9,50");
  assert.deepEqual(editionEvaluations(first), []);
  assert.ok(profile.practices.items.every((item) => !item.photo));
  // Cada foto pertence a um só ano, também quando o arquivo é o mesmo.
  const gallery = galleryEditions(profile.editions);
  assert.deepEqual(gallery.map(({ year, photos }) => [year, photos.length]), [[2026, 11], [2024, 7]]);
  const files = gallery.flatMap(({ year, photos }) =>
    photos.map(({ src, alt }) => {
      assert.ok(alt.trim() && src.includes(`/${year}/`), src);
      return readFileSync(`public${src}`).toString("base64");
    }),
  );
  assert.equal(new Set(files).size, 18);
  assert.deepEqual(
    [profile.objectives, profile.pillars, profile.practices].map(({ items }) => items.length),
    [6, 3, 4],
  );
  // Botões e capa só apontam para arquivos publicados, com o tamanho informado.
  const [booklet] = profileMaterials(profile.editions);
  const pdf = readFileSync(`public${booklet.file!.href}`);
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.equal(pdf.length, booklet.file!.bytes);
  assert.ok(readFileSync(`public${booklet.cover!.src}`).length);
  assert.equal(formationProfile("paz"), undefined);
});
test("Minha Escola é Antirracista: edição de 2025, sem resultados, com cartilha e fotos existentes", () => {
  const profile = formationProfile("antirracista")!;
  const editions = publishedEditions(profile.editions);
  assert.deepEqual(editions.map((item) => item.year), [2025]);
  const [current] = editions;
  // Período e eixo aguardam a equipe.
  assert.equal(current.axis, undefined);
  assert.deepEqual(editionFacts(current), []);
  assert.deepEqual([editionIndicators(current), editionEvaluations(current)], [[], []]);
  assert.deepEqual(
    [profile.objectives, profile.pillars, profile.practices].map(({ items }) => items.length),
    [6, 3, 4],
  );
  const [{ photos }] = galleryEditions(profile.editions);
  assert.equal(photos.length, 7);
  for (const { src, alt } of photos) {
    assert.ok(alt.trim() && src.startsWith("/formacoes/antirracista/2025/"), src);
    assert.ok(readFileSync(`public${src}`).length);
  }
  const [booklet, ...others] = profileMaterials(profile.editions);
  assert.deepEqual([booklet.year, booklet.file!.pages, others.length], [2025, 46, 0]);
  const pdf = readFileSync(`public${booklet.file!.href}`);
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.equal(pdf.length, booklet.file!.bytes);
  assert.ok(readFileSync(`public${booklet.cover!.src}`).length);
});
test("Violência contra a Mulher: edição de 2026, participantes sem virar respondentes, cartilha de 2025", () => {
  const profile = formationProfile("mulher")!;
  const editions = publishedEditions(profile.editions);
  // 2024 e 2025 não aparecem sem confirmação da equipe.
  assert.deepEqual(editions.map((item) => item.year), [2026]);
  const [current] = editions;
  assert.equal(current.axis, undefined);
  assert.deepEqual([editionFacts(current), editionIndicators(current)], [[], []]);
  const [{ respondents, attendees, overall, criteria }] = editionEvaluations(current);
  assert.deepEqual([respondents, attendees], [undefined, 511]);
  // Percentual e médias nas escalas originais.
  assert.deepEqual(
    [overall!, ...criteria].map((score) => [score.label, scoreText(score)]),
    [
      ["Satisfação geral do evento", "97%"],
      ["Média pedagógica", "9,67 em escala de 0 a 10"],
      ["Média logística", "9,44 em escala de 0 a 10"],
    ],
  );
  assert.deepEqual(
    [profile.objectives, profile.pillars, profile.practices].map(({ items }) => items.length),
    [6, 3, 4],
  );
  const [{ photos }] = galleryEditions(profile.editions);
  assert.equal(photos.length, 15);
  for (const { src, alt } of photos) {
    assert.ok(alt.trim() && src.startsWith("/formacoes/mulher/2026/"), src);
    assert.ok(readFileSync(`public${src}`).length);
  }
  const [booklet, ...others] = profileMaterials(profile.editions);
  assert.deepEqual([booklet.year, booklet.file!.pages, others.length], [2025, 28, 0]);
  const pdf = readFileSync(`public${booklet.file!.href}`);
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.equal(pdf.length, booklet.file!.bytes);
  assert.ok(readFileSync(`public${booklet.cover!.src}`).length);
});
test("galeria e materiais: ano novo com fotos vem primeiro e materiais se separam por ano (dados sintéticos)", () => {
  const photo = { src: "/a.webp", alt: "Sintética", width: 1, height: 1 };
  const { editions } = formationProfile("sustentavel")!;
  const later = [...editions, { year: 2027, photos: [photo] }, { year: 2028, axis: "Sem fotos" }];
  assert.deepEqual(galleryEditions(later).map(({ year }) => year), [2027, 2026, 2024]);
  const [booklet] = profileMaterials(editions);
  assert.deepEqual(materialGroups([booklet]), [{ items: [booklet] }]);
  const older = { ...booklet, title: "Antiga", year: 2024 };
  assert.deepEqual(
    materialGroups([older, booklet]).map(({ year, items }) => [year, items.length]),
    [[2026, 1], [2024, 1]],
  );
});
test("edições: ano sem informação fica oculto; resultados seguem a edição (dados sintéticos)", () => {
  const scale = { min: 1, max: 5 };
  const editions: Edition[] = [
    { year: 2028, axis: "  ", photos: [], indicators: {} },
    {
      year: 2029,
      workload: "Sintética",
      indicators: {
        satisfacao: { value: 90, suffix: "%", source: "Teste" },
        inscritos: { value: 12, source: "Teste" },
      },
      evaluation: {
        respondents: 3,
        source: "Teste",
        scores: { relevancia: { value: 4, scale }, geral: { value: 5, scale } },
      },
    },
    { year: 2030, axis: "Eixo sintético" },
  ];
  const [recent, previous, ...rest] = publishedEditions(editions);
  assert.deepEqual([recent.year, previous.year, rest.length], [2030, 2029, 0]);
  assert.deepEqual(editionFacts(previous), [{ label: "Carga horária", value: "Sintética" }]);
  // Ordem prevista, sem os indicadores não informados.
  assert.deepEqual(
    editionIndicators(previous).map(({ title, year }) => [title, year]),
    [["Inscritos", 2029], ["Índice de satisfação", 2029]],
  );
  const [evaluation] = editionEvaluations(previous);
  assert.equal(evaluation.overall?.label, "Satisfação geral do evento");
  assert.deepEqual(evaluation.criteria.map((item) => item.label), ["Relevância da temática"]);
  assert.deepEqual([editionIndicators(recent), editionEvaluations(recent)], [[], []]);
});

test("inscrição: visitante e senha provisória passam pelo acesso; demais vão ao evento", () => {
  const next = "?proximo=%2Feventos%2Fa";
  assert.equal(registrationHref("a", null), `/entrar${next}`);
  const participant = { role: "participante", mustChange: true };
  assert.equal(registrationHref("a", participant), `/participante/alterar-senha${next}`);
  assert.equal(registrationHref("a", { ...participant, mustChange: false }), "/eventos/a");
  assert.equal(registrationHref("a", { role: "admin", mustChange: false }), "/eventos/a");
});
test("retorno do login aceita somente páginas de evento do portal", () => {
  for (const path of [
    "/eventos/dialogos-para-a-paz",
    "/eventos/jornada-123/inscricao",
  ])
    assert.equal(safeReturnPath(path), path);
  for (const path of [
    "https://externo.example/eventos/a",
    "//externo.example",
    "/\\externo.example",
    "/eventos/../admin",
    "/eventos/a/inscricao?x=1",
    "/eventos/a\n",
    "/admin/participantes",
    "javascript:alert(1)",
    ["/eventos/a"],
    undefined,
  ])
    assert.equal(safeReturnPath(path), undefined);
  assert.equal(withReturnPath("/entrar", "//externo.example"), "/entrar");
  assert.equal(
    withReturnPath("/entrar", "/eventos/a/inscricao"),
    "/entrar?proximo=%2Feventos%2Fa%2Finscricao",
  );
});
