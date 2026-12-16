import { test } from "node:test";
import assert from "node:assert/strict";
import {
  categories,
  categoryOf,
  formationIds,
  publicFormations,
  themes,
} from "../src/data/formations";
import { demoEvents } from "../src/data/demo";
import { monthHighlights, portalToday } from "../src/lib/highlights";
import { contrast, readableOn } from "../src/lib/journeys/identity";
import { newDraft, originalPalettes } from "../src/lib/journeys/model";
import { journeyDraftSchema } from "../src/lib/journeys/schema";
import { safeReturnPath, withReturnPath } from "../src/lib/return-path";
import type { PortalEvent } from "../src/lib/types";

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
});

function live(id: string, date: string, endDate = date): PortalEvent {
  const event = { ...newDraft(id, "diretores"), title: id, date };
  event.journey = { ...event.journey!, publication: "published", endDate };
  return event;
}
test("destaques: mês vigente, período que atravessa meses, encerrados ao final", () => {
  const draft = live("rascunho", "2027-03-12");
  draft.journey!.publication = "draft";
  const events = [
    live("encerrado", "2027-03-02"),
    live("futuro", "2027-03-25"),
    live("atravessa", "2027-02-26", "2027-03-20"),
    live("abril", "2027-04-01"),
    live("fevereiro", "2027-02-28"),
    draft,
  ];
  assert.deepEqual(
    monthHighlights(events, "2027-03-10").map((event) => event.id),
    ["atravessa", "futuro", "encerrado"],
  );
  assert.deepEqual(monthHighlights(events, "2027-06-10"), []);
  // O exemplo histórico oculto da agenda também não é destacado.
  assert.deepEqual(monthHighlights(demoEvents, "2026-11-15"), []);
  assert.equal(monthHighlights(demoEvents, "2026-12-16").length, 4);
});
test("destaques: a virada do mês segue o fuso institucional", () => {
  assert.equal(portalToday(new Date("2027-01-01T01:00:00Z")), "2026-12-31");
  assert.equal(portalToday(new Date("2027-01-01T03:00:00Z")), "2027-01-01");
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
