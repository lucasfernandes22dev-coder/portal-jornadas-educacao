import { test, expect, apiPost, loginAdmin, loginParticipant, onboard } from "./fixtures";
import type { APIRequestContext, Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import type { PortalEvent, ThemeId } from "../../src/lib/types";
import { portalToday } from "../../src/lib/highlights";

const api = "/api/admin/jornadas";
async function publishToday(
  request: APIRequestContext,
  themeId: ThemeId,
  title: string,
  patch: Partial<PortalEvent> = {},
) {
  const date = portalToday();
  const draft = (
    await (
      await apiPost(request, api, {
        action: "create",
        themeId,
        title,
        year: Number(date.slice(0, 4)),
      })
    ).json()
  ).event as PortalEvent;
  const saved = await apiPost(request, api, {
    action: "save",
    expectedRevision: draft.journey!.revision,
    event: {
      ...draft,
      description: "Descrição sintética",
      date,
      time: "00:00",
      endTime: "23:59",
      modality: "Online",
      capacity: 10,
      registrationStart: "2020-01-01",
      registrationEnd: date,
      journey: { ...draft.journey!, endDate: date },
      ...patch,
    },
  });
  expect(saved.status()).toBe(200);
  const published = await apiPost(request, api, {
    action: "publish",
    id: draft.id,
    expectedRevision: (await saved.json()).event.journey.revision,
  });
  expect(published.status()).toBe(200);
  return draft.id;
}
async function showHighlight(page: Page, id: string) {
  const target = page.locator(`[data-highlight="${id}"]`);
  for (let i = 0; i < 10 && !(await target.count()); i++)
    await page.getByRole("button", { name: "Próximo destaque" }).click();
  await expect(target).toBeVisible();
  return target;
}

test("destaque do mês leva à inscrição e o login, com troca de senha, retorna ao evento", async ({
  page,
  request: admin,
}, info) => {
  await loginAdmin(admin);
  const id = await publishToday(admin, "diretores", "Encontro Sintético de Diretores");
  const closedId = await publishToday(admin, "espanhol", "Workshop Sintético Encerrado", {
    closed: true,
  });
  await page.goto("/");
  const closed = await showHighlight(page, closedId);
  await expect(closed).toContainText("Inscrições encerradas");
  await expect(closed.getByRole("link", { name: "Inscrever-se" })).toHaveCount(0);
  const highlight = await showHighlight(page, id);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Encontro Sintético de Diretores",
  );
  await expect(highlight).toContainText("Formação de Lideranças");
  await expect(
    highlight.getByRole("link", { name: "Conhecer o evento" }),
  ).toHaveAttribute("href", `/eventos/${id}`);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({ path: `tmp/destaque-${info.project.name}.png` });

  await highlight.getByRole("link", { name: "Inscrever-se" }).click();
  await expect(page).toHaveURL(new RegExp(`/eventos/${id}#inscricao$`));
  await page.getByRole("link", { name: "Inscrever-se", exact: true }).click();
  await expect(page).toHaveURL(/\/entrar\?proximo=/);
  await expect(page.getByText("Você voltará ao evento")).toBeVisible();
  await page.getByLabel("CPF de exemplo").fill("00000000000");
  await page.getByLabel("Senha", { exact: true }).fill("Participante@2026!");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page).toHaveURL(/\/participante\/alterar-senha\?proximo=/);
  await page.getByLabel("Nova senha", { exact: true }).fill("Senha pessoal de teste 2026!");
  await page.getByLabel("Confirmar nova senha").fill("Senha pessoal de teste 2026!");
  await page.getByRole("button", { name: "Salvar nova senha" }).click();
  await expect(page).toHaveURL(new RegExp(`/eventos/${id}/inscricao$`));
  await page.getByRole("button", { name: "Preencher com dados de exemplo" }).click();
  await page.getByLabel("Li o aviso").check();
  await page.getByRole("button", { name: "Confirmar inscrição demonstrativa" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Seu próximo encontro");
});

test("login habitual retorna ao evento e ignora destino externo", async ({ page }) => {
  await onboard(page.request);
  for (const [start, end] of [
    ["/eventos/praticas-antirracistas/inscricao", /\/eventos\/praticas-antirracistas\/inscricao$/],
    ["/entrar?proximo=https%3A%2F%2Fexterno.example%2F", /127\.0\.0\.1:3100\/participante\/perfil$/],
    ["/entrar?proximo=%2F%2Fexterno.example", /127\.0\.0\.1:3100\/participante\/perfil$/],
  ] as const) {
    await page.context().clearCookies();
    await page.goto(start);
    await page.getByLabel("CPF de exemplo").fill("00000000000");
    await page.getByLabel("Senha", { exact: true }).fill("Senha pessoal de teste 2026!");
    await page.getByRole("button", { name: "Entrar", exact: true }).click();
    await expect(page).toHaveURL(end);
  }
  await loginParticipant(page.request);
});

test("sem evento no mês, a home mantém a abertura institucional", async ({ page }) => {
  await loginAdmin(page.request);
  for (const id of [
    "dialogos-para-a-paz",
    "praticas-antirracistas",
    "territorios-sustentaveis",
    "educar-para-proteger",
  ])
    expect(
      (await apiPost(page.request, api, { action: "archive", id, expectedRevision: 0 })).status(),
    ).toBe(200);
  await page.goto("/");
  await expect(page.locator("[data-highlight]")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Transformar");
  await page.getByRole("link", { name: "Conhecer as jornadas" }).click();
  await expect(page).toHaveURL(/\/#jornadas$/);
});

test("agenda separa as três categorias e a gestão filtra por categoria e formação", async ({
  page,
}, info) => {
  await loginAdmin(page.request);
  const id = await publishToday(page.request, "lingua-inglesa", "Workshop Sintético de Inglês");
  await page.goto("/eventos");
  const region = (name: string) => page.getByRole("region", { name, exact: true });
  await expect(region("Jornadas Formativas").locator(".event-card")).toHaveCount(4);
  await expect(region("Talk & Learn").locator(".event-card")).toHaveCount(1);
  await expect(region("Formação de Lideranças")).toContainText("Nenhum evento publicado");
  await expect(page.locator("main input, main select")).toHaveCount(0);
  await page.screenshot({ path: `tmp/categorias-${info.project.name}.png`, fullPage: true });
  await page.goto(`/eventos/${id}`);
  await expect(page.locator(".detail-banner")).toContainText("Talk & Learn");
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze())
      .violations,
  ).toEqual([]);

  await page.goto("/admin/jornadas");
  await page.getByRole("combobox", { name: "Categoria", exact: true }).selectOption("talk-learn");
  await expect(page.locator("[data-journey-card]")).toHaveCount(1);
  await expect(page.getByRole("combobox", { name: "Formação", exact: true }).locator("option")).toHaveText([
    "Todas",
    "Workshop de Língua Inglesa",
    "Workshop de Espanhol",
  ]);
  await page.getByRole("combobox", { name: "Categoria", exact: true }).selectOption("liderancas");
  await expect(page.locator("[data-journey-card]")).toHaveCount(0);
  await page.getByRole("button", { name: "Criar novo evento", exact: true }).click();
  await expect(
    page.getByRole("dialog").getByRole("group", { name: "Formação de Lideranças" }).getByRole("button"),
  ).toHaveCount(2);
  await page.screenshot({ path: `tmp/criar-evento-${info.project.name}.png` });
});
