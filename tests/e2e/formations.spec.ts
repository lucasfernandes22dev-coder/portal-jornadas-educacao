import { test, expect, apiPost, loginAdmin, loginParticipant, onboard } from "./fixtures";
import type { APIRequestContext, Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import type { PortalEvent, ThemeId } from "../../src/lib/types";

const api = "/api/admin/jornadas";
const portalToday = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Fortaleza" }).format(new Date());
const demoIds = [
  "dialogos-para-a-paz",
  "praticas-antirracistas",
  "territorios-sustentaveis",
  "educar-para-proteger",
];
async function archiveDemo(request: APIRequestContext) {
  for (const id of demoIds)
    expect(
      (await apiPost(request, api, { action: "archive", id, expectedRevision: 0 })).status(),
    ).toBe(200);
}
async function expectAccessible(page: Page) {
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
    page.url(),
  ).toEqual([]);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    page.url(),
  ).toBe(true);
}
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
async function showEvent(page: Page, id: string) {
  const target = page.locator(`[data-highlight="${id}"]`);
  for (let i = 0; i < 10 && !(await target.count()); i++)
    await page.getByRole("button", { name: "Próximo evento" }).click();
  await expect(target).toBeVisible();
  return target;
}

test("abertura alterna só eventos com inscrições abertas; login com troca de senha retorna ao evento", async ({
  page,
  request: admin,
}, info) => {
  await loginAdmin(admin);
  const id = await publishToday(admin, "diretores", "Encontro Sintético de Diretores");
  await publishToday(admin, "espanhol", "Workshop Sintético Encerrado", { closed: true });
  await page.goto("/");
  // Três exemplos abertos + o novo; o lotado e o encerrado ficam de fora.
  const position = page.locator("main").getByText(/ de 4$/);
  await expect(position).toBeVisible();
  const seen = new Set<string>();
  for (let i = 0; i < 4; i++) {
    const current = page.locator("[data-highlight]");
    seen.add((await current.getAttribute("data-highlight"))!);
    await expect(current.getByRole("link", { name: "Inscrever-se" })).toBeVisible();
    await page.getByRole("button", { name: "Próximo evento" }).click();
  }
  expect([...seen].sort()).toEqual([id, ...demoIds.slice(0, 3)].sort());
  await expect(page.locator("main")).not.toContainText(/destaque|evento do mês/i);
  // Com evento aberto, as seções institucionais vêm abaixo, sem a segunda abertura.
  await expect(page.locator("#abertura-titulo")).toHaveCount(0);
  await expect(page.locator("main > section").nth(1)).toHaveId("o-projeto");

  const current = await showEvent(page, id);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Encontro Sintético de Diretores",
  );
  await expect(current.getByRole("link", { name: "Conhecer o evento" })).toHaveAttribute(
    "href",
    "/formacoes/diretores",
  );
  await expectAccessible(page);
  await page.screenshot({ path: `tmp/abertura-${info.project.name}.png`, fullPage: true });

  await current.getByRole("link", { name: "Inscrever-se" }).click();
  await expect(page).toHaveURL(/\/entrar\?proximo=/);
  await expect(page.getByText("Você voltará ao evento")).toBeVisible();
  await page.getByLabel("CPF de exemplo").fill("00000000000");
  await page.getByLabel("Senha", { exact: true }).fill("Participante@2026!");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page).toHaveURL(/\/participante\/alterar-senha\?proximo=/);
  await page.getByLabel("Nova senha", { exact: true }).fill("Senha pessoal de teste 2026!");
  await page.getByLabel("Confirmar nova senha").fill("Senha pessoal de teste 2026!");
  await page.getByRole("button", { name: "Salvar nova senha" }).click();
  await expect(page).toHaveURL(new RegExp(`/eventos/${id}$`));
  await page.getByRole("link", { name: "Inscrever-se", exact: true }).click();
  await page.getByRole("button", { name: "Preencher com dados de exemplo" }).click();
  await page.getByLabel("Li o aviso").check();
  await page.getByRole("button", { name: "Confirmar inscrição demonstrativa" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Seu próximo encontro");

  // Já autenticado, a abertura leva direto à página operacional.
  await page.goto("/");
  await (await showEvent(page, id)).getByRole("link", { name: "Inscrever-se" }).click();
  await expect(page).toHaveURL(new RegExp(`/eventos/${id}$`));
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

test("sem inscrições abertas, a home mantém a abertura institucional e a formação mostra Em breve", async ({
  page,
}, info) => {
  await loginAdmin(page.request);
  await archiveDemo(page.request);
  await publishToday(page.request, "paz", "Encontro Sintético Encerrado", { closed: true });
  await page.goto("/");
  await expect(page.locator("[data-highlight]")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Formar para transformar",
  );
  await expect(page.locator("#abertura-titulo")).toHaveCount(1);
  await expect(page.locator("main .theme-seal")).toHaveCount(4);
  await expectAccessible(page);
  await page.screenshot({ path: `tmp/home-institucional-${info.project.name}.png`, fullPage: true });
  await page.getByRole("link", { name: "Conheça nossas jornadas" }).click();
  await expect(page).toHaveURL(/\/como-funciona\?aba=jornadas$/);
  await expect(page.getByRole("tab", { name: "Jornadas Formativas" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.locator("#tematicas h2")).toBeVisible();
  await page.goto("/formacoes/paz");
  await expect(page.locator(".formation-bar").getByText("Em breve", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Inscrever-se" })).toHaveCount(0);
  await expect(page.locator(".event-card")).toHaveCount(0);
});

test("Como Funciona: três abas por clique, teclado e endereço levam às oito formações", async ({
  page,
}, info) => {
  await page.goto("/");
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: "Abrir menu" }).click();
  await page
    .getByRole("navigation", { name: "Navegação principal" })
    .getByRole("link", { name: "Como Funciona" })
    .click();
  const tab = (name: string) => page.getByRole("tab", { name, exact: true });
  const cards = page.getByRole("tabpanel").locator(".theme-card");
  await expect(tab("Jornadas Formativas")).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#tematicas").getByRole("link")).toHaveCount(4);
  await tab("Jornadas Formativas").press("ArrowRight");
  await expect(tab("Formação de Lideranças")).toBeFocused();
  await expect(cards).toHaveCount(2);
  await expect(page.getByRole("tabpanel").locator("img, .theme-seal")).toHaveCount(0);
  await expectAccessible(page);
  await page.screenshot({ path: `tmp/como-funciona-liderancas-${info.project.name}.png`, fullPage: true });
  await tab("Talk & Learn").click();
  await expect(page).toHaveURL(/aba=talk-learn$/);
  await page.reload();
  await expect(tab("Talk & Learn")).toHaveAttribute("aria-selected", "true");
  await cards.filter({ hasText: "Espanhol" }).click();
  await expect(page).toHaveURL(/\/formacoes\/espanhol$/);

  for (const id of [
    "paz",
    "antirracista",
    "sustentavel",
    "mulher",
    "diretores",
    "gerencias-regionais",
    "lingua-inglesa",
    "espanhol",
  ]) {
    expect((await page.goto(`/formacoes/${id}`))!.status(), id).toBe(200);
    await expect(page.locator(`.formation-page.theme-${id} h1`)).toBeVisible();
    await expect(page.getByText("ainda serão publicados pela equipe")).toBeVisible();
    // Blocos sem conteúdo não aparecem, nem nos atalhos.
    await expect(page.getByRole("navigation", { name: "Seções da formação" }).getByRole("link")).toHaveText([
      "Apresentação",
      "Inscrições",
    ]);
  }
  await page.getByRole("link", { name: "Como Funciona", exact: true }).last().click();
  await expect(tab("Talk & Learn")).toHaveAttribute("aria-selected", "true");
  for (const id of ["nova-jornada", "inexistente"])
    expect((await page.goto(`/formacoes/${id}`))!.status(), id).toBe(404);
});

test("página da formação: cabeçalho fixo, identidade e escolha entre edições abertas", async ({
  page,
}, info) => {
  await loginAdmin(page.request);
  const id = await publishToday(page.request, "paz", "Segunda Edição Sintética");
  await page.context().clearCookies();
  await page.goto("/formacoes/paz");
  const bar = page.locator(".formation-bar");
  await expect(bar).toHaveCSS("background-color", "rgb(83, 58, 145)");
  await expect(page.getByRole("img", { name: /^Arte oficial/ })).toBeVisible();
  await page.screenshot({ path: `tmp/formacao-${info.project.name}.png`, fullPage: true });
  await bar.getByRole("link", { name: "Inscrições" }).click();
  await expect(page).toHaveURL(/#inscricoes$/);
  await page.waitForFunction(() => window.scrollY > 200);
  await expect.poll(async () => Math.round((await bar.boundingBox())!.y)).toBe(0);
  // O título da seção fica abaixo do cabeçalho, sem ser coberto.
  await expect
    .poll(async () => {
      const header = (await bar.boundingBox())!;
      const title = (await page.getByRole("heading", { name: "Inscrições" }).boundingBox())!;
      return title.y >= header.y + header.height;
    })
    .toBe(true);
  const trigger = bar.getByRole("button", { name: "Inscrever-se" });
  await trigger.click();
  await expect(bar.locator("#edicoes-abertas a")).toHaveCount(2);
  await expectAccessible(page);
  await page.screenshot({ path: `tmp/formacao-edicoes-${info.project.name}.png` });
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(bar.locator("#edicoes-abertas")).toBeHidden();
  await trigger.click();
  await expect(bar.getByRole("link", { name: /^Segunda Edição Sintética/ })).toHaveAttribute(
    "href",
    `/entrar?proximo=%2Feventos%2F${id}`,
  );
  // Uma única edição aberta dispensa a escolha.
  await page.goto("/formacoes/antirracista");
  await expect(bar.getByRole("link", { name: "Inscrever-se" })).toHaveAttribute(
    "href",
    "/entrar?proximo=%2Feventos%2Fpraticas-antirracistas",
  );
  // Evento lotado não dá acesso à inscrição.
  await page.goto("/formacoes/mulher");
  await expect(bar.getByText("Em breve", { exact: true })).toBeVisible();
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
