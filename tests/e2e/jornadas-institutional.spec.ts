import { test, expect } from "./fixtures";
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
    "Da formação à prática escolar",
    "Uma história de transformação",
    "Galeria de fotos",
    "Compromisso com a educação paraibana",
    "Formação que conecta.Educação que transforma.",
    "Um portal para explorar juntos.",
  ]);
  for (const id of ["numeros", "avaliacoes", "galeria", "materiais", "tematicas"])
    await expect(page.locator(`#${id}`)).toHaveCount(0);
  await expect(page.locator("#o-projeto img")).toHaveCount(3);
  const closing = page.locator("#realizacao");
  await expect(closing).toContainText("Secretaria de Estado da Educação");
  await expect(closing).toContainText("Secretaria da Mulher e da Diversidade Humana");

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

  // Toda âncora da própria página aponta para uma seção existente, inclusive Sobre o Portal.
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

test("Nossas formações: quatro cartões e Detalhes leva à formação em Como Funciona", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator("#formacoes li");
  await expect(cards.getByRole("heading", { level: 3 })).toHaveText([
    "Escola Sustentável",
    "Minha Escola é Antirracista",
    "Cultura de Paz nas Escolas",
    "Prevenção e Enfrentamento à Violência Contra a Mulher",
  ]);
  const details = page.locator("#formacoes").getByRole("link", { name: /^Detalhes/ });
  for (const [index, id] of ["sustentavel", "antirracista", "paz", "mulher"].entries())
    await expect(details.nth(index)).toHaveAttribute(
      "href",
      `/como-funciona?aba=jornadas#jornada-${id}`,
    );
  await details.nth(2).click();
  await expect(page).toHaveURL(/\/como-funciona\?aba=jornadas#jornada-paz$/);
  await expect(page.locator("#jornada-paz")).toBeInViewport();
  await expect(page.locator("#jornada-paz h3")).toHaveText("Cultura de Paz nas Escolas");
});

test("Como Funciona: a aba Jornadas Formativas traz somente as Temáticas Transversais", async ({
  page,
}, info) => {
  await page.goto("/como-funciona?aba=jornadas");
  await expect(page.locator("#painel-jornadas section")).toHaveCount(1);
  await expect(page.locator("#painel-jornadas h2")).toHaveText([
    "Diferentes temáticas, um mesmo propósito",
  ]);
  // Percorre a página para carregar as artes antes da análise e da captura.
  const arts = page.locator("#tematicas img");
  for (let i = 0; i < 4; i++) {
    await arts.nth(i).scrollIntoViewIfNeeded();
    await expect
      .poll(() => arts.nth(i).evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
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
  for (const [width, pillars, flow, formations] of [
    [1440, 4, 4, 4],
    [1024, 4, 4, 2],
    [768, 2, 1, 2],
    [360, 1, 1, 1],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await perRow(page, "#formacoes li"), `formações ${width}`).toBe(formations);
    expect(await perRow(page, "#pilares li"), `pilares ${width}`).toBe(pillars);
    expect(await perRow(page, "#fluxo li"), `fluxo ${width}`).toBe(flow);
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
  await page.goto("/");
  await page.mouse.move(700, 500);
  // Distância do centro de "Visão geral" ao meio da área abaixo do cabeçalho.
  const offset = () =>
    page.locator("#o-projeto").evaluate((section) => {
      const header = section.ownerDocument.querySelector(".site-header")!.getBoundingClientRect().bottom;
      const box = section.getBoundingClientRect();
      return Math.round(box.top + box.height / 2 - (header + (innerHeight - header) / 2));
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
  await page.locator("#fluxo li").last().evaluate((item) => item.scrollIntoView({ block: "center" }));
  for (const item of await page.locator("#pilares li, #fluxo li, #fluxo header").all())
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