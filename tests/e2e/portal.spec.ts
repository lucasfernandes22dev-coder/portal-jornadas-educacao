import {
  test,
  expect,
  onboard,
  loginAdmin,
  loginParticipant,
} from "./fixtures";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }, info) => {
  await onboard(page.context().request);
  if (info.title.includes("admin cria"))
    await loginAdmin(page.context().request);
});

test("home, navegação, filtros dependentes, vazio e página inexistente", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Transformar",
  );
  await expect(page.locator(".theme-card")).toHaveCount(4);
  await expect(page.locator("footer")).toHaveCount(1);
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
  await expect(page.locator(".theme-card")).toHaveCount(4);
  await expect(page.locator(".theme-card .theme-seal")).toHaveCount(4);
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Abrir menu" }).click();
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
  await page.getByLabel("GRE de exemplo").selectOption("GRE Exemplo B");
  await expect(page.locator(".event-card")).toHaveCount(1);
  await page
    .getByLabel("Município fictício")
    .selectOption("Município Encontro (fictício)");
  await page
    .getByLabel("Escola de exemplo")
    .selectOption("Escola Exemplo Encontro");
  await page.getByLabel("GRE de exemplo").selectOption("GRE Exemplo A");
  await expect(page.getByLabel("Município fictício")).toHaveValue("");
  await expect(page.getByLabel("Escola de exemplo")).toBeDisabled();
  await page.getByLabel("Buscar evento").fill("sem resultado");
  await expect(
    page.getByRole("heading", { name: "Nenhum encontro por aqui." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(page.locator(".event-card")).toHaveCount(5);
  await page.goto("/pagina-inexistente");
  await expect(
    page.getByRole("heading", { name: "Vamos encontrar outro caminho." }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("inscrição com oficina, validação de e-mail, duplicidade e cancelamento", async ({
  page,
}) => {
  await page.goto("/eventos/dialogos-para-a-paz");
  await page.getByRole("link", { name: "Simular inscrição" }).click();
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
  await page.getByRole("link", { name: "Simular inscrição" }).click();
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
  await expect(card).toContainText("Cancelado");
  await page.reload();
  await expect(page.locator(".registration-card")).toHaveCount(2);
  await expect(
    page
      .locator(".registration-card")
      .filter({ hasText: "Diálogos que constroem" }),
  ).toContainText("Cancelado");
});

test("evento sem oficinas, lotado e encerrado", async ({ page }) => {
  await page.goto("/eventos/educar-para-proteger/inscricao");
  await expect(
    page.getByRole("heading", { name: "Inscrição indisponível" }),
  ).toBeVisible();
  await page.goto("/eventos/encontro-de-saberes");
  await expect(
    page.getByRole("link", { name: "Simular inscrição" }),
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

test("admin cria e edita evento com oficina, exporta CSV e restaura memória", async ({
  page,
}) => {
  await page.goto("/admin");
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
    .getByLabel("Título *", { exact: true })
    .fill("Encontro Fictício Editado");
  await page.getByRole("button", { name: "Salvar evento localmente" }).click();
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
  ).toHaveCount(0);
});

test("acessibilidade automatizada e ausência de rolagem horizontal nas telas principais", async ({
  page,
}, testInfo) => {
  for (const [index, route] of [
    "/",
    "/formacoes",
    "/eventos",
    "/eventos/dialogos-para-a-paz",
    "/eventos/dialogos-para-a-paz/inscricao",
    "/participante",
    "/admin",
    "/participante/perfil",
    "/participante/vinculos",
    "/participante/inscricoes",
    "/participante/historico",
    "/participante/eventos",
    "/participante/suporte",
    "/admin/participantes",
    "/admin/importar",
    "/entrar",
    "/admin/entrar",
  ].entries()) {
    if (route.startsWith("/admin")) await loginAdmin(page.context().request);
    else if (route.startsWith("/participante"))
      await loginParticipant(page.context().request);
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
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
