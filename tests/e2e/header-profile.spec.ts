import { test, expect, onboard, apiPost, loginAdmin, origin } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";

test("cabeçalho de visitante e senha obrigatória antes do perfil autenticado", async ({
  page,
}, info) => {
  await page.goto("/");
  const header = page.locator(".site-header");
  await expect(header.locator("#menu-principal > a")).toHaveText([
    "Início",
    "Sobre o Portal",
    "Como Funciona",
    "Eventos",
    "Área do participante",
  ]);
  await expect(header.getByRole("button", { name: /^Perfil/ })).toHaveCount(0);
  if (info.project.name === "mobile")
    await header.getByRole("button", { name: "Abrir menu" }).click();
  await header
    .getByRole("link", { name: "Área do participante", exact: true })
    .click();
  await expect(page).toHaveURL(/\/entrar$/);
  await page.getByLabel("CPF de exemplo").fill("00000000000");
  await page.getByLabel("Senha", { exact: true }).fill("Participante@2026!");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page).toHaveURL(/\/participante\/alterar-senha$/);
  await expect(header.getByRole("button", { name: /^Perfil/ })).toHaveCount(0);
  await expect(header).not.toContainText("Participante Exemplo");
  expect((await page.request.get("/api/participante/registros")).status()).toBe(
    403,
  );
  await page
    .getByLabel("Nova senha", { exact: true })
    .fill("Senha pessoal de teste 2026!");
  await page
    .getByLabel("Confirmar nova senha")
    .fill("Senha pessoal de teste 2026!");
  await page.getByRole("button", { name: "Salvar nova senha" }).click();
  await expect(page).toHaveURL(/\/participante\/perfil$/);
  const { account } = await (await page.request.get("/api/acesso")).json();
  const names = account.name.trim().split(/\s+/);
  const short = names.length > 1 ? `${names[0]} ${names.at(-1)}` : names[0];
  await expect(
    header.getByRole("button", { name: `Perfil de ${short}`, exact: true }),
  ).toBeVisible();
  await expect(
    header.getByRole("link", { name: "Área do participante", exact: true }),
  ).toHaveCount(0);
  await expect(header).not.toContainText(account.cpf);
  await expect(header).not.toContainText(account.email);
});

test("menu com quatro itens cabe nas larguras intermediárias, com e sem perfil", async ({ page }) => {
  for (const signedIn of [false, true]) {
    if (signedIn) await onboard(page.request);
    for (const width of [1001, 1024, 1100, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/como-funciona");
      const items = page.locator("#menu-principal > a");
      await expect(items.first()).toBeVisible();
      const tops = await items.evaluateAll((links) =>
        links
          .filter((link) => !link.classList.contains("button"))
          .map((link) => [link.getBoundingClientRect().height, link.scrollWidth > link.clientWidth]),
      );
      expect(new Set(tops.map(([height]) => height)).size, `${width}px`).toBe(1);
      expect(tops.every(([height, cut]) => Number(height) < 60 && !cut), `${width}px`).toBe(true);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        `${width}px`,
      ).toBe(true);
    }
  }
});

test("perfil navega entre páginas e fecha por teclado, seleção e clique externo", async ({
  page,
}, info) => {
  await onboard(page.request);
  await page.goto("/");
  const header = page.locator(".site-header");
  const trigger = header.getByRole("button", { name: /^Perfil de / });
  const menu = header.getByRole("navigation", {
    name: "Menu do perfil",
    exact: true,
  });
  const { account } = await (await page.request.get("/api/acesso")).json();
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toBeVisible();
  await expect(
    header.locator("strong").filter({ hasText: account.name }),
  ).toHaveText(account.name);
  await expect(header.getByText("Participante", { exact: true })).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(
    menu.getByRole("link", { name: "Meus dados", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("End");
  await expect(
    menu.getByRole("button", { name: "Sair", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Home");
  await page.keyboard.press("Tab");
  await expect(
    menu.getByRole("link", { name: "Minhas inscrições", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.press("ArrowDown");
  await expect(
    menu.getByRole("link", { name: "Meus dados", exact: true }),
  ).toBeFocused();
  await page.getByRole("main").click({ position: { x: 2, y: 300 } });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  for (const [label, route, title] of [
    ["Meus dados", "/participante/perfil", "Meu perfil"],
    ["Minhas inscrições", "/participante/inscricoes", "Minhas Inscrições"],
    ["Meus certificados", "/participante/certificados", "Meus Certificados"],
  ]) {
    await trigger.click();
    await menu.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(origin + route);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  }
  await page.goto("/eventos");
  await expect(trigger).toBeVisible();
  if (info.project.name === "mobile")
    await header.getByRole("button", { name: "Abrir menu" }).click();
  await header
    .getByRole("navigation", { name: "Navegação principal", exact: true })
    .getByRole("link", { name: "Início", exact: true })
    .click();
  await expect(page).toHaveURL(origin + "/");
  await page.reload();
  await expect(trigger).toBeVisible();
  await trigger.click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: `tmp/cabecalho-perfil-${info.project.name}.png`,
    fullPage: true,
  });
});

test("sair trata falha, revoga sessão e restaura o cabeçalho público na home", async ({
  page,
}) => {
  await onboard(page.request);
  await page.goto("/eventos");
  const header = page.locator(".site-header");
  const trigger = header.getByRole("button", { name: /^Perfil de / });
  const menu = header.getByRole("navigation", {
    name: "Menu do perfil",
    exact: true,
  });
  await trigger.click();
  await page.route("**/api/acesso", async (route) => {
    if (
      route.request().method() === "POST" &&
      route.request().postDataJSON().action === "logout"
    )
      await route.fulfill({ status: 500, json: { error: "Falha de teste" } });
    else await route.continue();
  });
  await menu.getByRole("button", { name: "Sair", exact: true }).click();
  await expect(header.getByRole("alert")).toContainText(
    "Não foi possível sair",
  );
  expect(
    (await (await page.request.get("/api/acesso")).json()).account,
  ).not.toBeNull();
  await page.unroute("**/api/acesso");
  // Simula uma consulta iniciada antes do logout que só termina depois dele.
  const oldAccount = (await (await page.request.get("/api/acesso")).json())
    .account;
  let releaseOld!: () => void;
  const oldGate = new Promise<void>((resolve) => {
    releaseOld = resolve;
  });
  let holdingOld = false;
  await page.route("**/api/acesso", async (route) => {
    if (route.request().method() === "GET" && !holdingOld) {
      holdingOld = true;
      await oldGate;
      await route.fulfill({
        json: { account: oldAccount },
        headers: { "x-test-old-response": "true" },
      });
    } else await route.continue();
  });
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect.poll(() => holdingOld).toBe(true);
  await menu.getByRole("button", { name: "Sair", exact: true }).click();
  await expect(page).toHaveURL(origin + "/");
  const oldResponse = page.waitForResponse(
    (response) => response.headers()["x-test-old-response"] === "true",
  );
  releaseOld();
  await oldResponse;
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => requestAnimationFrame(() => resolve())),
  );
  await expect(trigger).toHaveCount(0);
  await expect(header.locator("#menu-principal > a")).toHaveText([
    "Início",
    "Sobre o Portal",
    "Como Funciona",
    "Eventos",
    "Área do participante",
  ]);
  expect(
    (await (await page.request.get("/api/acesso")).json()).account,
  ).toBeNull();
  expect((await page.request.get("/api/participante/registros")).status()).toBe(
    401,
  );
  await page.goto("/participante/perfil");
  await expect(page).toHaveURL(/\/entrar$/);
});

test("nome extenso vem da conta e perfil cabe em celulares e tablets sem alterar acesso administrativo", async ({
  page,
  browser,
}, info) => {
  await onboard(page.request);
  const { account } = await (await page.request.get("/api/acesso")).json();
  const admin = await browser.newContext({ baseURL: origin });
  await loginAdmin(admin.request);
  const name =
    "Participante Exemplo de Nome Institucional Muito Extenso SobrenomeExtraordinariamenteLongo";
  expect(
    (
      await apiPost(admin.request, "/api/admin/participantes", {
        action: "update",
        id: account.id,
        person: { ...account, name },
      })
    ).status(),
  ).toBe(200);
  await admin.close();
  await page.goto("/");
  const header = page.locator(".site-header");
  const trigger = header.getByRole("button", {
    name: "Perfil de Participante SobrenomeExtraordinariamenteLongo",
    exact: true,
  });
  for (const width of [320, 390, 580, 768, 1000, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(trigger).toBeVisible();
    await trigger.click();
    await expect(header.getByText(name, { exact: true })).toBeVisible();
    await expect(header).not.toContainText(account.cpf);
    await expect(header).not.toContainText(account.email);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `Largura ${width}`,
    ).toBe(true);
    const panel = await header
      .getByRole("navigation", { name: "Menu do perfil", exact: true })
      .locator("..")
      .boundingBox();
    expect(panel!.x).toBeGreaterThanOrEqual(0);
    expect(panel!.x + panel!.width).toBeLessThanOrEqual(width);
    await page.keyboard.press("Escape");
  }
  await page.screenshot({
    path: `tmp/cabecalho-nome-extenso-${info.project.name}.png`,
    fullPage: true,
  });
  await loginAdmin(page.request);
  await page.goto("/admin");
  await expect(header.getByRole("button", { name: /^Perfil/ })).toBeVisible();
  await expect(page).toHaveURL(/\/admin\/participantes$/);
  await expect(
    page
      .getByRole("navigation", { name: "Menu administrativo", exact: true })
      .getByRole("link"),
  ).toHaveCount(5);
  await expect(header.locator("#menu-principal > a")).toHaveText([
    "Início",
    "Sobre o Portal",
    "Como Funciona",
    "Eventos",
  ]);
});

test("cabeçalho acompanha a página até o fim, sem cobrir âncoras nem cortar o menu", async ({
  page,
}, info) => {
  const header = page.locator(".site-header");
  const top = async () => Math.round((await header.boundingBox())!.y);
  const toEnd = () =>
    page.evaluate(() =>
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
    );
  for (const path of ["/", "/como-funciona", "/eventos", "/eventos/dialogos-para-a-paz", "/entrar"]) {
    await page.goto(path);
    await toEnd();
    await expect.poll(top, path).toBe(0);
  }
  await page.goto("/");
  await toEnd();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);
  await page.screenshot({ path: `tmp/cabecalho-fim-${info.project.name}.png` });
  // A altura reservada em CSS é a do cabeçalho.
  expect((await header.boundingBox())!.height).toBe(info.project.name === "mobile" ? 77 : 81);
  if (info.project.name === "mobile")
    await header.getByRole("button", { name: "Abrir menu" }).click();
  await header.getByRole("link", { name: "Sobre o Portal" }).click();
  await expect
    .poll(async () => {
      const bar = (await header.boundingBox())!;
      const section = (await page.locator("#sobre").boundingBox())!;
      return Math.round(section.y - bar.y - bar.height);
    })
    .toBe(24);
  // Em tela muito baixa, o cabeçalho volta a rolar com a página.
  await page.setViewportSize({ width: 800, height: 400 });
  await toEnd();
  expect(await top()).toBeLessThan(0);
});
