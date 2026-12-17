import { test, expect } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

/** Quantos itens da lista ficam na primeira linha. */
const perRow = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((items) => {
    const tops = items.map((item) => Math.round(item.getBoundingClientRect().top));
    return tops.filter((top) => top === tops[0]).length;
  });

test("página das Jornadas Formativas: conteúdo, seções ocultas, linha do tempo e temáticas", async ({
  page,
}, info) => {
  await page.goto("/como-funciona");
  await expect(page.locator("#painel-jornadas h2")).toHaveText([
    "Jornada Formativa Educação sem Barreiras",
    "O projeto — Visão geral",
    "Quatro pilares da formação",
    "Da formação à prática escolar",
    "Uma história de transformação",
    "Diferentes temáticas, um mesmo propósito",
    "Compromisso com a educação paraibana",
  ]);
  for (const id of ["numeros", "avaliacoes", "galeria", "materiais"])
    await expect(page.locator(`#${id}`)).toHaveCount(0);
  const overview = page.locator("#o-projeto");
  await expect(overview).toContainText("Secretaria de Estado da Educação");
  await expect(overview).toContainText("Secretaria da Mulher e da Diversidade Humana");

  const years = page.getByRole("tablist", { name: "Anos da trajetória" }).getByRole("tab");
  await expect(years).toHaveText([/^2024/, /^2025/]);
  await years.first().press("ArrowRight");
  await expect(years.last()).toBeFocused();
  await expect(page.locator("#marco-2025")).toContainText("trilha de formações");
  await expect(page.locator("#marco-2024")).toBeHidden();
  await years.first().click();
  await expect(page.locator("#marco-2024")).toContainText("projeto piloto");

  // Percorre a página para carregar as artes antes da análise e da captura.
  const arts = page.locator("#tematicas img");
  for (let i = 0; i < 4; i++) {
    await arts.nth(i).scrollIntoViewIfNeeded();
    await expect
      .poll(() => arts.nth(i).evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({ path: `tmp/jornadas-${info.project.name}.png`, fullPage: true });

  await page.getByRole("link", { name: "Conheça nossas jornadas" }).click();
  await expect(page.locator("#tematicas h2")).toBeInViewport();
  const links = page.locator("#tematicas").getByRole("link");
  for (const [index, id] of ["sustentavel", "antirracista", "paz", "mulher"].entries())
    await expect(links.nth(index)).toHaveAttribute("href", `/formacoes/${id}`);
  await links.nth(2).click();
  await expect(page).toHaveURL(/\/formacoes\/paz$/);
  await expect(page.locator(".formation-bar")).toBeVisible();
});

test("página das Jornadas Formativas: colunas por largura, sem rolagem horizontal", async ({
  page,
}, info) => {
  test.skip(info.project.name === "mobile", "Larguras definidas no próprio cenário");
  await page.goto("/como-funciona");
  for (const [width, pillars, flow] of [
    [1440, 4, 4],
    [1024, 4, 4],
    [768, 2, 1],
    [360, 1, 1],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await perRow(page, "#pilares li"), `pilares ${width}`).toBe(pillars);
    expect(await perRow(page, "#fluxo li"), `fluxo ${width}`).toBe(flow);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      `rolagem ${width}`,
    ).toBe(true);
    if (width === 768)
      await page.screenshot({ path: "tmp/jornadas-tablet.png", fullPage: true });
  }
});

test("movimento: a aba anima ao abrir, a rolagem revela tudo e a preferência reduzida desliga", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/como-funciona");
  await page.locator("#fluxo li").last().evaluate((item) => item.scrollIntoView({ block: "center" }));
  for (const item of await page.locator("#pilares li, #fluxo li, #fluxo header").all())
    await expect(item).toHaveCSS("opacity", "1");
  // Observa cada quadro: a animação dura menos de meio segundo.
  const animated = page.waitForFunction(
    () => !!document.getElementById("painel-liderancas")?.getAnimations().length,
  );
  await page.getByRole("tab", { name: "Formação de Lideranças" }).click();
  await animated;
  await expect(page.locator("#painel-liderancas")).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(page.locator("#painel-liderancas")).toBeVisible();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});