import { test, expect, archiveDemo, loginAdmin } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

async function expectAccessible(page: Page) {
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
}
/** Quantos itens da lista ficam na primeira linha. */
const perRow = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((items) => {
    const tops = items.map((item) => Math.round(item.getBoundingClientRect().top));
    return tops.filter((top) => top === tops[0]).length;
  });

test("home: seções institucionais em ordem, seções ocultas e linha do tempo", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(page.locator("main h2")).toHaveText([
    "Visão geral",
    "Nossas formações",
    "Quatro pilares da formação",
    "Uma história de transformação",
    "Galeria de fotos",
    "Compromisso com a educação paraibana",
    "Mapa de Alcance da Jornada Formativa",
    "Suporte e Dúvidas",
    "Um portal para explorar juntos.",
  ]);
  for (const id of ["numeros", "avaliacoes", "galeria", "materiais", "tematicas"])
    await expect(page.locator(`#${id}`)).toHaveCount(0);
  // Visão geral: o fluxo da formação à prática fica ao lado do texto, no lugar dos números.
  const flow = page.locator("#o-projeto #fluxo");
  await expect(flow.getByRole("heading", { level: 3 })).toHaveText("Da formação à prática escolar");
  await expect(flow.getByRole("heading", { level: 4 })).toHaveText([
    "SEE/PB",
    "GREs",
    "ESCOLAS",
    "ESTUDANTES",
  ]);
  await expect(page.getByText("Onde as formações acontecem")).toHaveCount(0);
  await page.locator("#o-projeto").screenshot({ path: `tmp/visao-geral-${info.project.name}.png` });
  const commitment = page.locator("#realizacao");
  await expect(commitment.getByRole("heading", { level: 3 })).toHaveText(["SEE/PB", "GEFDP", "SEMDH"]);
  await expect(commitment.getByText("Respeito à diversidade", { exact: true })).toBeVisible();
  await expect(commitment).toContainText("Secretaria de Estado da Educação");
  await expect(commitment).toContainText("Secretaria da Mulher e da Diversidade Humana");

  await commitment.screenshot({ path: `tmp/compromisso-${info.project.name}.png` });

  // Suporte no lugar de Sobre o Portal: central ainda desativada, com o e-mail disponível.
  const support = page.locator("#suporte");
  await expect(page.locator("#sobre")).toHaveCount(0);
  await expect(support.getByRole("heading", { level: 3 })).toHaveText(["Parte técnica", "Parte pedagógica"]);
  await expect(support.getByRole("button", { name: /Falar com o suporte/ })).toBeDisabled();
  await expect(support.getByRole("link")).toHaveAttribute("href", "mailto:gefdp@see.pb.gov.br");
  await support.screenshot({ path: `tmp/suporte-${info.project.name}.png` });

  // Nossa Trajetória: só título, introdução e carrossel, sem os anos e seus textos.
  await expect(page.locator("#trajetoria [role=tablist]")).toHaveCount(0);
  await expect(page.locator("#trajetoria")).not.toContainText("projeto piloto");
  // Miniaturas levam à principal; Pausar alterna para Reproduzir.
  const carousel = page.getByRole("region", { name: "Fotos da Jornada Formativa" });
  const thumbs = carousel.getByRole("button", { name: /^Mostrar foto/ });
  await expect(thumbs).toHaveCount(22);
  await thumbs.nth(4).click();
  await expect(thumbs.nth(4)).toHaveAttribute("aria-current", "true");
  await expect(carousel.locator("p[aria-live]")).toContainText("Foto 5 de 22");
  await carousel.getByRole("button", { name: "Próxima foto" }).click();
  await expect(thumbs.nth(5)).toHaveAttribute("aria-current", "true");
  const toggle = carousel.getByRole("button", { name: /^(Pausar|Reproduzir)$/ });
  const label = (await toggle.textContent())?.trim();
  await toggle.click();
  await expect(toggle).toHaveText(label === "Pausar" ? "Reproduzir" : "Pausar");
  // Ver galeria: todas as fotos em grade; a escolhida vai para o destaque e a janela fecha.
  await carousel.getByRole("button", { name: "Ver galeria" }).click();
  const picker = page.getByRole("dialog", { name: "Galeria de fotos" });
  await expect(picker.getByRole("button")).toHaveCount(23);
  await picker.getByRole("button").nth(10).click();
  await expect(picker).toBeHidden();
  await expect(thumbs.nth(9)).toHaveAttribute("aria-current", "true");

  // Toda âncora da própria página aponta para uma seção existente.
  const anchors = await page.locator('a[href*="#"]').evaluateAll((links: HTMLAnchorElement[]) =>
    links
      .filter((link) => link.pathname === location.pathname)
      .map((link) => link.hash.slice(1))
      .filter((id) => !document.getElementById(id)),
  );
  expect(anchors).toEqual([]);
  await expectAccessible(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({ path: `tmp/home-jornadas-${info.project.name}.png`, fullPage: true });
});

test("Nossas formações: cartões compactos abrem descrição, informações e Detalhes", async ({
  page,
}) => {
  // Sem inscrições abertas, a home fica na cor institucional e mostra os selos.
  await loginAdmin(page.request);
  await archiveDemo(page.request);
  await page.context().clearCookies();
  await page.goto("/");
  const section = page.locator("#formacoes");
  const titles = [
    "Escola Sustentável",
    "Minha Escola é Antirracista",
    "Cultura de Paz nas Escolas",
    "Prevenção e Enfrentamento à Violência Contra a Mulher",
  ];
  await expect(section.getByRole("heading", { level: 3 })).toHaveText(titles);
  // Na cor institucional, nenhum painel nem Detalhes.
  const panel = section.locator("#formacao-aberta");
  const details = section.getByRole("link", { name: /^Detalhes/ });
  await expect(panel).toHaveCount(0);
  await expect(details).toHaveCount(0);

  const tile = (name: string) => section.getByRole("button", { name, exact: true });
  for (const [index, id] of ["sustentavel", "antirracista", "paz", "mulher"].entries()) {
    await tile(titles[index]).click();
    await expect(tile(titles[index])).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toContainText(titles[index]);
    await expect(details).toHaveAttribute("href", `/como-funciona?aba=jornadas#jornada-${id}`);
  }
  // Informações ainda sem valor aparecem como pendentes.
  await expect(panel.locator("dt")).toHaveText(["Público", "Carga horária", "Modalidade", "Período"]);
  await expect(panel.locator("dd").first()).toHaveText("A definir");
  await expectAccessible(page);

  // Clicar de novo fecha; Esc fecha e devolve o foco ao cartão.
  await tile(titles[3]).click();
  await expect(panel).toHaveCount(0);
  await tile(titles[1]).click();
  await details.focus();
  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
  await expect(tile(titles[1])).toBeFocused();

  // Segue as cores do portal: o selo da abertura abre a mesma jornada, e o cartão muda as cores.
  const theme = page.locator(".portal-theme");
  await page
    .getByRole("group", { name: "Cores do portal por jornada" })
    .getByRole("button", { name: titles[0] })
    .click();
  await expect(theme).toHaveAttribute("data-portal-theme", "sustentavel");
  await expect(panel).toContainText(titles[0]);
  await page.getByRole("button", { name: "Restaurar cores institucionais" }).first().click();
  await expect(theme).toHaveAttribute("data-portal-theme", "institucional");
  await expect(panel).toHaveCount(0);

  await tile(titles[2]).click();
  await expect(theme).toHaveAttribute("data-portal-theme", "paz");
  await details.click();
  await expect(page).toHaveURL(/\/como-funciona\?aba=jornadas#jornada-paz$/);
  await expect(page.locator("#jornada-paz")).toBeInViewport();
  await expect(page.locator("#jornada-paz h3")).toHaveText("Cultura de Paz nas Escolas");
});

test("Mapa de Alcance: total fixo e municípios que passam sozinhos", async ({ page }, info) => {
  await page.goto("/");
  const section = page.locator("#alcance");
  const name = section.getByRole("heading", { level: 3 });
  await expect(section.locator("svg [data-id]")).toHaveCount(223);
  await expect(section.getByText("603 escolas em 223 municípios")).toBeVisible();
  // Sem filtro nem botão de pausa, a pedido do usuário.
  await expect(section.locator("select, button")).toHaveCount(0);

  // Com movimento reduzido, fica no município com mais escolas; o clique leva a outro.
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(3_000);
  await expect(name).toHaveText("João Pessoa");
  await section.locator('svg [data-id="2509701"]').click();
  await expect(name).toHaveText("Monteiro");
  await expect(section).toContainText("5ª GRE");
  await expectAccessible(page);
  await section.screenshot({ path: `tmp/mapa-${info.project.name}.png` });

  // Sem essa preferência, passa sozinho e espera com o cursor sobre um município.
  await page.mouse.move(0, 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  // Só passa com o mapa na tela: volta a ele se a página se deslocar enquanto carrega.
  await expect(async () => {
    await name.scrollIntoViewIfNeeded();
    await expect(name).toHaveText("Campina Grande", { timeout: 1_000 });
  }).toPass({ timeout: 15_000 });
  await section.locator('svg [data-id="2509701"]').hover();
  await expect(name).toHaveText("Monteiro");
  await page.waitForTimeout(3_000);
  await expect(name).toHaveText("Monteiro");
  await page.mouse.move(0, 0);
  await expect(name).not.toHaveText("Monteiro");
});

test("Jornada: a aba Jornadas Formativas traz somente as Temáticas Transversais", async ({
  page,
}, info) => {
  await page.goto("/como-funciona?aba=jornadas");
  await expect(page.locator("#painel-jornadas section")).toHaveCount(1);
  await expect(page.locator("#painel-jornadas h2")).toHaveText([
    "Diferentes temáticas, um mesmo propósito",
  ]);
  await expect(page.locator("#tematicas .eyebrow")).toHaveText("JORNADAS FORMATIVAS");
  // No computador, o título cabe em uma linha.
  if (info.project.name === "desktop")
    expect((await page.locator("#tematicas h2").boundingBox())!.height).toBeLessThan(80);
  await expect(page.locator("#tematicas .theme-seal")).toHaveCount(4);
  // O fundo dos filtros mantém as cores da Jornada Formativa em qualquer tema.
  await expect(page.locator('main svg[data-portal-theme="institucional"] path').first()).toHaveCSS(
    "fill",
    "rgb(102, 195, 169)",
  );
  await expectAccessible(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({ path: `tmp/jornadas-${info.project.name}.png`, fullPage: true });

  const links = page.locator("#tematicas").getByRole("link");
  for (const [index, id] of ["sustentavel", "antirracista", "paz", "mulher"].entries())
    await expect(links.nth(index)).toHaveAttribute("href", `/formacoes/${id}`);
  await links.nth(2).click();
  await expect(page).toHaveURL(/\/formacoes\/paz$/);
  await expect(page.locator(".formation-bar")).toBeVisible();
});

test("seções institucionais: colunas por largura, sem rolagem horizontal", async ({
  page,
}, info) => {
  test.skip(info.project.name === "mobile", "Larguras definidas no próprio cenário");
  await page.goto("/");
  for (const [width, pillars, overview, formations] of [
    [1440, 4, 2, 4],
    [1024, 4, 2, 2],
    [768, 2, 1, 2],
    [360, 1, 1, 1],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await perRow(page, "#formacoes li"), `formações ${width}`).toBe(formations);
    expect(await perRow(page, "#pilares li"), `pilares ${width}`).toBe(pillars);
    // Visão geral: texto e fluxo lado a lado nas telas largas.
    const columns = await page
      .locator("#o-projeto > .container")
      .evaluate((box) => getComputedStyle(box).gridTemplateColumns.split(" ").length);
    expect(columns, `visão geral ${width}`).toBe(overview);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      `rolagem ${width}`,
    ).toBe(true);
    if (width === 768)
      await page.screenshot({ path: "tmp/home-jornadas-tablet.png", fullPage: true });
  }
});

test("rolagem: a roda freia no centro da seção próxima, sem puxar de volta", async ({
  page,
}, info) => {
  test.skip(info.project.name === "mobile", "Só a roda do mouse aciona a parada");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  // A roda só vale depois que ScrollBrake passa a ouvir a página; antes disso, não há parada.
  await page.addInitScript(() => {
    const listen = window.addEventListener;
    window.addEventListener = function (this: Window, ...args: Parameters<typeof listen>) {
      if (args[0] === "scrollend") document.documentElement.dataset.brakeReady = "true";
      return listen.apply(this, args);
    } as typeof listen;
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-brake-ready", "true");
  await page.mouse.move(700, 500);
  // Distância do centro de "Visão geral" ao meio da área abaixo do cabeçalho.
  const offset = () =>
    page.locator("#o-projeto").evaluate((section) => {
      const header = section.ownerDocument.querySelector(".site-header")!.getBoundingClientRect().bottom;
      const box = section.getBoundingClientRect();
      // Math.round pode devolver -0, que toBe distingue de 0.
      return Math.round(box.top + box.height / 2 - (header + (innerHeight - header) / 2)) || 0;
    });
  for (let i = 0; i < 3; i++) await page.mouse.wheel(0, 100);
  await expect.poll(offset, { timeout: 5_000 }).toBe(0);
  // Longe de qualquer seção, a página fica onde parou.
  await page.mouse.wheel(0, 120);
  await page.waitForTimeout(1_500);
  expect(Math.abs(await offset())).toBeGreaterThan(60);
  // Com movimento reduzido, sem parada.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  for (let i = 0; i < 3; i++) await page.mouse.wheel(0, 100);
  await page.waitForTimeout(1_500);
  expect(await page.evaluate(() => Math.round(scrollY))).toBe(300);
});

test("movimento: a aba anima ao abrir, a rolagem revela tudo e a preferência reduzida desliga", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator("#pilares li").last().evaluate((item) => item.scrollIntoView({ block: "center" }));
  for (const item of await page.locator("#pilares li, #pilares header, #fluxo li").all())
    await expect(item).toHaveCSS("opacity", "1");
  await page.goto("/como-funciona");
  const panel = page.getByRole("tabpanel", { name: "Formação de Lideranças" });
  // Espera esvaziar a fila oculta da carga em partes, que repete o painel por um instante.
  await expect(page.locator('[id^="S:"]')).toHaveCount(0);
  // Observa cada quadro: a animação dura menos de meio segundo.
  const animated = page.waitForFunction(
    () => !!document.getElementById("painel-liderancas")?.getAnimations().length,
  );
  await page.getByRole("tab", { name: "Formação de Lideranças" }).click();
  await animated;
  await expect(panel).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(panel).toBeVisible();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});