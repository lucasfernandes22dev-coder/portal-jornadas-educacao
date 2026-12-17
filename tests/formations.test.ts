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
  homeContent,
} from "../src/data/institutional";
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
    homeContent,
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
