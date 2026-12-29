import {
  test,
  expect,
  onboard,
  loginAdmin,
  loginParticipant,
  apiPost,
} from "./fixtures";
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

async function checkTypography(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  const issues = await page.evaluate(() => {
    const bodyFont = getComputedStyle(document.body).fontFamily;
    const titleFont = getComputedStyle(
      document.querySelector("h1")!,
    ).fontFamily;
    const errors: string[] = [];
    for (const element of document.querySelectorAll(
      ".site-header *, main *, footer *",
    )) {
      if (
        !Array.from(element.childNodes).some(
          (node) =>
            node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
        ) ||
        !element.getBoundingClientRect().width
      )
        continue;
      const style = getComputedStyle(element);
      if (
        ![bodyFont, titleFont].includes(style.fontFamily) ||
        !["400", "700"].includes(style.fontWeight) ||
        (style.fontFamily === titleFont && style.fontWeight !== "400") ||
        style.fontSynthesis !== "none"
      )
        errors.push(
          `${element.tagName}.${element.getAttribute("class") || ""}: ${style.fontFamily}, ${style.fontWeight}, ${style.fontSynthesis}`,
        );
    }
    for (const element of document.querySelectorAll(
      "h1, h2, .art-caption strong, .theme-card h3 > strong, .stats-grid strong, .account-summary strong",
    )) {
      const style = getComputedStyle(element);
      if (style.fontFamily !== titleFont || style.fontWeight !== "400")
        errors.push(`Anton nativa: ${element.tagName}.${element.className}`);
    }
    for (const element of document.querySelectorAll(
      "input, select, textarea, label, code, td:not(:has(a))",
    )) {
      const style = getComputedStyle(element);
      if (style.fontFamily !== bodyFont || style.fontWeight !== "400")
        errors.push(
          `Montserrat Regular: ${element.tagName}.${element.className}`,
        );
    }
    for (const element of document.querySelectorAll(
      "button, .button, .text-link, .main-nav > a, .account-menu nav a",
    )) {
      const style = getComputedStyle(element);
      if (style.fontFamily !== bodyFont || style.fontWeight !== "700")
        errors.push(`Montserrat Bold: ${element.tagName}.${element.className}`);
    }
    return errors;
  });
  expect(issues, `Tipografia: ${page.url()}`).toEqual([]);
}

test.beforeEach(async ({ page }, info) => {
  await onboard(page.context().request);
  if (info.title.includes("admin cria"))
    await loginAdmin(page.context().request);
});

test("home, navegação pública, eventos sem filtros, links e página inexistente", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".theme-card")).toHaveCount(0);
  const footer = page.locator("footer");
  await expect(footer).toHaveCount(1);
  await expect(footer).toContainText("CEP: 58015-900 | João Pessoa/PB");
  for (const [name, href] of [
    ["www.paraiba.pb.gov.br", "https://www.paraiba.pb.gov.br"],
    ["gefdp@see.pb.gov.br", "mailto:gefdp@see.pb.gov.br"],
    ["@educaformapb", "https://www.instagram.com/educaformapb/"],
  ])
    await expect(footer.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
  await footer.scrollIntoViewIfNeeded();
  await expect
    .poll(() => footer.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  await footer.screenshot({ path: `tmp/rodape-${testInfo.project.name}.png` });
  await expect(page.locator('a[href="/formacoes"]')).toHaveCount(0);
  await expect(page.locator("#menu-principal > a")).toHaveText([
    "Início",
    "Jornada",
    "Eventos",
  ]);
  await expect(
    page.locator(".site-header").getByRole("button", { name: /^Perfil de / }),
  ).toBeVisible();
  await expect(page.locator("#jornadas")).toHaveCount(0);
  await expect(page.locator(".header-logo")).toHaveText(
    "Jornada Formativa Educação Sem Barreiras — início do portal",
  );
  await expect(page.locator("#o-projeto h2")).toHaveText("Visão geral");
  const publicLinks = await page
    .locator('a[href^="/"]')
    .evaluateAll((links) => [
      ...new Set(links.map((link) => link.getAttribute("href")!)),
    ]);
  for (const href of publicLinks)
    expect(
      (await page.request.get(href)).status(),
      `Link público: ${href}`,
    ).toBe(200);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: `tmp/home-${testInfo.project.name}.png`,
    fullPage: true,
  });
  await page.goto("/formacoes");
  await expect(page).toHaveURL(/\/como-funciona$/);
  await expect(page.locator(".theme-card")).toHaveCount(4);
  await expect(page.locator("#tematicas").getByRole("link")).toHaveCount(4);
  await expect(page.locator('a[href="/formacoes"]')).toHaveCount(0);
  const navigation = page.getByRole("navigation", {
    name: "Navegação principal",
  });
  await expect(
    navigation.getByRole("link", { name: "Formações", exact: true }),
  ).toHaveCount(0);
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await expect(page.locator("#menu-principal > a")).toHaveText([
      "Início",
      "Jornada",
      "Eventos",
    ]);
    await page
      .getByRole("navigation", { name: "Navegação principal" })
      .getByRole("link", { name: "Eventos", exact: true })
      .click();
  } else {
    await page
      .getByRole("navigation", { name: "Navegação principal" })
      .getByRole("link", { name: "Eventos", exact: true })
      .click();
  }
  if (testInfo.project.name === "mobile")
    await expect(
      page.getByRole("button", { name: "Abrir menu" }),
    ).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByLabel("GRE de exemplo")).toHaveCount(0);
  await expect(page.getByLabel("Município fictício")).toHaveCount(0);
  await expect(page.getByLabel("Escola de exemplo")).toHaveCount(0);
  await expect(
    page.locator("main input, main select, .filter-panel"),
  ).toHaveCount(0);
  await expect(page.getByRole("button", { name: /filtro/i })).toHaveCount(0);
  await expect(page.locator(".event-card")).toHaveCount(4);
  await page.goto("/eventos?formacao=paz&periodo=anteriores");
  await expect(page.locator(".event-card")).toHaveCount(4);
  for (const theme of ["paz", "antirracista", "sustentavel", "mulher"])
    await expect(page.locator(`.event-grid > .theme-${theme}`)).toHaveCount(1);
  await expect(
    page.locator('main a[href="/eventos/encontro-de-saberes"]'),
  ).toHaveCount(0);
  const stored = await (await page.request.get("/api/portal")).json();
  expect(
    stored.events.some(
      (event: { id: string }) => event.id === "encontro-de-saberes",
    ),
  ).toBe(true);
  expect(
    stored.registrations.some(
      (registration: { eventId: string }) =>
        registration.eventId === "encontro-de-saberes",
    ),
  ).toBe(true);
  await page.reload();
  await expect(page.locator(".event-card")).toHaveCount(4);
  await expect(page.getByRole("link", { name: "Conhecer o evento", exact: true })).toHaveCount(4);
  const eventLinks = await page
    .getByRole("link", { name: "Conhecer o evento", exact: true })
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
  expect(eventLinks).toHaveLength(4);
  await page.screenshot({
    path: `tmp/eventos-${testInfo.project.name}.png`,
    fullPage: true,
  });
  for (const href of eventLinks)
    expect((await page.request.get(href)).status(), `Detalhe: ${href}`).toBe(
      200,
    );
  await page
    .getByRole("link", { name: "Conhecer o evento", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(new RegExp(eventLinks[0] + "$"));
  await expect(page.locator(".detail-banner h1")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Programação", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar aos eventos" }).click();
  await expect(page).toHaveURL(/\/eventos$/);
  await page.goto("/pagina-inexistente");
  await expect(
    page.getByRole("heading", { name: "Vamos encontrar outro caminho." }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("inscrição com oficina, cancelamento invisível, reinscrição e histórico administrativo", async ({
  page,
}) => {
  await page.goto("/eventos/dialogos-para-a-paz");
  await page.getByRole("link", { name: "Inscrever-se" }).click();
  await expect(page.getByLabel("CPF demonstrativo")).toHaveAttribute(
    "readonly",
    "",
  );
  await page
    .getByRole("button", { name: "Preencher com dados de exemplo" })
    .click();
  await page
    .getByLabel("Confirme o e-mail de exemplo")
    .fill("diferente@example.com");
  await page.getByLabel("Li o aviso").check();
  await page
    .getByRole("button", { name: "Confirmar inscrição demonstrativa" })
    .click();
  await expect(page.locator('form [role="alert"]')).toContainText(
    "confirmação",
  );
  await page
    .getByLabel("Confirme o e-mail de exemplo")
    .fill("participante@example.com");
  await page.getByLabel("Oficina de escuta e diálogo").check();
  await page
    .getByRole("button", { name: "Confirmar inscrição demonstrativa" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Seu próximo encontro está marcado." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Ver minhas inscrições" }).click();
  await expect(
    page
      .locator(".registration-card")
      .filter({ hasText: "Diálogos que constroem" }),
  ).toContainText("Oficina de escuta e diálogo");
  await page
    .locator(".registration-card")
    .filter({ hasText: "Diálogos que constroem" })
    .getByRole("link")
    .click();
  await expect(page.getByText("79 disponíveis de 80")).toBeVisible();
  await page.getByRole("link", { name: "Inscrever-se" }).click();
  await expect(
    page.getByRole("heading", { name: "Você já está nesta jornada." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Ver área do participante" }).click();
  const card = page
    .locator(".registration-card")
    .filter({ hasText: "Diálogos que constroem" });
  await card
    .getByRole("button", { name: "Cancelar inscrição", exact: true })
    .click();
  await card.getByRole("button", { name: "Sim, cancelar inscrição" }).click();
  await expect(card).toHaveCount(0);
  const afterCancel = await (await page.request.get("/api/portal")).json();
  const canceled = afterCancel.registrations.find(
    (r: { eventId: string; participantId: string; status: string }) =>
      r.eventId === "dialogos-para-a-paz" &&
      r.participantId === "participante-demo" &&
      r.status === "cancelado",
  );
  expect(canceled).toBeTruthy();
  expect(
    (
      await (await page.request.get("/api/participante/registros")).json()
    ).records.some(
      (r: { registrationId: string }) => r.registrationId === canceled.id,
    ),
  ).toBe(false);
  await page.reload();
  await expect(card).toHaveCount(0);
  await page.goto("/eventos/dialogos-para-a-paz");
  await expect(page.getByText("80 disponíveis de 80")).toBeVisible();
  await expect(
    page
      .locator(".activity-card")
      .filter({ hasText: "Oficina de escuta e diálogo" }),
  ).toContainText("30 vagas demonstrativas disponíveis");
  await page.getByRole("link", { name: "Inscrever-se" }).click();
  await page
    .getByRole("button", { name: "Preencher com dados de exemplo" })
    .click();
  await page.getByLabel("Oficina de escuta e diálogo").check();
  await page.getByLabel("Li o aviso").check();
  await page
    .getByRole("button", { name: "Confirmar inscrição demonstrativa" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Seu próximo encontro está marcado." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Ver minhas inscrições" }).click();
  await expect(card).toHaveCount(1);
  const activeState = await (await page.request.get("/api/portal")).json();
  const active = activeState.registrations.filter(
    (r: { eventId: string; participantId: string; status: string }) =>
      r.eventId === "dialogos-para-a-paz" &&
      r.participantId === "participante-demo" &&
      r.status === "inscrito",
  );
  expect(active).toHaveLength(1);
  expect(active[0].id).not.toBe(canceled.id);
  // Duas tentativas concorrentes não produzem outra inscrição ativa.
  const duplicates = await Promise.all(
    ["duplicada-a", "duplicada-b"].map((id) =>
      apiPost(page.request, "/api/portal", {
        type: "register",
        registration: { ...active[0], id },
      }),
    ),
  );
  expect(duplicates.map((response) => response.status())).toEqual([400, 400]);
  await page.goto("/eventos/dialogos-para-a-paz");
  await expect(page.getByText("79 disponíveis de 80")).toBeVisible();
  await loginAdmin(page.request);
  const adminState = await (
    await page.request.get("/api/portal?detalhes=1")
  ).json();
  expect(
    adminState.registrations.find((r: { id: string }) => r.id === canceled.id)
      ?.status,
  ).toBe("cancelado");
  expect(
    adminState.registrations.filter(
      (r: { eventId: string; participantId: string; status: string }) =>
        r.eventId === "dialogos-para-a-paz" &&
        r.participantId === "participante-demo" &&
        r.status === "inscrito",
    ),
  ).toHaveLength(1);
});

test("evento sem oficinas, lotado e encerrado", async ({ page }) => {
  await page.goto("/eventos/educar-para-proteger/inscricao");
  await expect(
    page.getByRole("heading", { name: "Inscrição indisponível" }),
  ).toBeVisible();
  await page.goto("/eventos/encontro-de-saberes");
  await expect(
    page.getByRole("link", { name: "Inscrever-se" }),
  ).toHaveCount(0);
  await page.goto("/eventos/praticas-antirracistas/inscricao");
  await expect(page.getByText("Evento sem atividades internas")).toBeVisible();
  await page
    .getByRole("button", { name: "Preencher com dados de exemplo" })
    .click();
  await page.getByLabel("Li o aviso").check();
  await page
    .getByRole("button", { name: "Confirmar inscrição demonstrativa" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Seu próximo encontro está marcado." }),
  ).toBeVisible();
});

test("requisições simultâneas criam somente uma inscrição ativa", async ({
  page,
}) => {
  const { account } = await (await page.request.get("/api/acesso")).json();
  const state = await (await page.request.get("/api/portal")).json();
  const registration = {
    ...state.registrations.find(
      (r: { participantId: string }) => r.participantId === account.personId,
    ),
    participantId: account.personId,
    professionalLinkId: account.links[0].id,
    eventId: "dialogos-para-a-paz",
    activityIds: ["escuta"],
    status: "inscrito",
  };
  const responses = await Promise.all(
    ["concorrente-a", "concorrente-b"].map((id) =>
      apiPost(page.request, "/api/portal", {
        type: "register",
        registration: { ...registration, id },
      }),
    ),
  );
  expect(responses.map((response) => response.status()).sort()).toEqual([
    200, 400,
  ]);
  const final = await (await page.request.get("/api/portal")).json();
  expect(
    final.registrations.filter(
      (r: { eventId: string; participantId: string; status: string }) =>
        r.eventId === registration.eventId &&
        r.participantId === account.personId &&
        r.status === "inscrito",
    ),
  ).toHaveLength(1);
  await page.goto("/participante/inscricoes");
  await expect(
    page
      .locator(".registration-card")
      .filter({ hasText: "Diálogos que constroem" }),
  ).toHaveCount(1);
});

test("admin cria rascunho, edita com a nova gestão, exporta CSV e preserva a edição ao restaurar", async ({
  page,
}) => {
  await page.goto("/admin/eventos");
  await page.getByRole("button", { name: "Novo evento", exact: true }).click();
  await page
    .getByLabel("Título *", { exact: true })
    .fill("Encontro Fictício de Teste");
  await page.getByLabel("Local fictício").fill("Auditório de Exemplo");
  await page
    .getByLabel("Descrição *", { exact: true })
    .fill("Descrição fictícia para validação.");
  await page.getByRole("button", { name: "Adicionar oficina" }).click();
  await page.getByLabel("Nome da oficina").fill("Oficina Exemplo");
  await page.getByRole("button", { name: "Salvar evento localmente" }).click();
  await expect(page.getByRole("status")).toContainText("salvo na base local");
  await page
    .getByRole("button", {
      name: "Editar Encontro Fictício de Teste",
      exact: true,
    })
    .click();
  await page
    .getByLabel("Título específico da edição *", { exact: true })
    .fill("Encontro Fictício Editado");
  await page.getByRole("button", { name: "Salvar rascunho" }).click();
  await expect(
    page.getByRole("link", { name: "Encontro Fictício Editado", exact: true }),
  ).toBeVisible();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Exportar CSV fictício" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("inscricoes-ficticias.csv");
  await page.getByRole("button", { name: "Restaurar demonstração" }).click();
  await page.getByRole("button", { name: "Confirmar restauração" }).click();
  await expect(
    page.getByRole("link", { name: "Encontro Fictício Editado", exact: true }),
  ).toHaveCount(1);
});

test("acessibilidade automatizada e ausência de rolagem horizontal nas telas principais", async ({
  page,
}, testInfo) => {
  for (const [index, route] of [
    "/",
    "/como-funciona",
    "/eventos",
    "/eventos/dialogos-para-a-paz",
    "/eventos/dialogos-para-a-paz/inscricao",
    "/participante",
    "/admin",
    "/participante/perfil",
    "/participante/vinculos",
    "/participante/inscricoes",
    "/participante/certificados",
    "/participante/historico",
    "/participante/eventos",
    "/participante/suporte",
    "/admin/participantes",
    "/admin/importar",
    "/entrar",
    "/admin/entrar",
    "/formacoes/paz",
    "/formacoes/mulher",
    "/formacoes/diretores",
  ].entries()) {
    if (route.startsWith("/admin")) await loginAdmin(page.context().request);
    else if (route.startsWith("/participante"))
      await loginParticipant(page.context().request);
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await checkTypography(page);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations, `Acessibilidade: ${route}`).toEqual([]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `Largura: ${route}`,
    ).toBe(true);
    if (index > 2)
      await page.screenshot({
        path: `tmp/tela-${index}-${testInfo.project.name}.png`,
        fullPage: true,
      });
  }
});

test("admin preserva a oficina de uma inscrição ativa ao rejeitar sua remoção", async ({
  page,
}) => {
  await page.goto("/eventos/dialogos-para-a-paz/inscricao");
  await page
    .getByRole("button", { name: "Preencher com dados de exemplo" })
    .click();
  await page.getByLabel("Oficina de escuta e diálogo").check();
  await page.getByLabel("Li o aviso").check();
  await page
    .getByRole("button", { name: "Confirmar inscrição demonstrativa" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Seu próximo encontro está marcado." }),
  ).toBeVisible();
  await loginAdmin(page.context().request);
  await page
    .getByRole("navigation", { name: "Navegação do rodapé" })
    .getByRole("link", { name: "Administração · demonstração" })
    .click();
  await expect(page).toHaveURL(/\/admin\/participantes$/);
  await page.goto("/admin/eventos");
  await page
    .getByRole("button", {
      name: "Editar Diálogos que constroem uma cultura de paz",
      exact: true,
    })
    .click();
  await page.getByRole("button", { name: "Remover oficina" }).first().click();
  await page.getByRole("button", { name: "Salvar evento localmente" }).click();
  await expect(page.locator('.editor [role="alert"]')).toContainText(
    "inscritos ativos",
  );
  await expect(
    page.getByRole("region", { name: "Editor de evento" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Descartar edição" }).click();
  await page
    .getByRole("link", {
      name: "Diálogos que constroem uma cultura de paz",
      exact: true,
    })
    .click();
  await expect(
    page
      .locator(".activity-card")
      .filter({ hasText: "Oficina de escuta e diálogo" }),
  ).toContainText("29 vagas demonstrativas disponíveis");
});
