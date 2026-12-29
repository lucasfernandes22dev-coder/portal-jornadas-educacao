import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { formationOf, type FormationId } from "../../src/data/formations";
import { portalThemeColors } from "../../src/lib/portal-theme";
import { test, expect, archiveDemo, loginAdmin, onboard, publishToday } from "./fixtures";

const seals: FormationId[] = ["sustentavel", "antirracista", "paz", "mulher"];
const rgb = (hex: string) =>
  `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")})`;
const purple = rgb("#533A91");
const portal = (page: Page) => page.locator(".portal-theme");
// Os cartões de Nossas formações têm os mesmos nomes: o selo é procurado no seu grupo.
const seal = (page: Page, id: FormationId) =>
  page
    .getByRole("group", { name: "Cores do portal por jornada" })
    .getByRole("button", { name: formationOf(id).title, exact: true });
const expectTheme = (page: Page, theme: string) =>
  expect(portal(page)).toHaveAttribute("data-portal-theme", theme);
async function expectAccessible(page: Page, label: string) {
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
    label,
  ).toEqual([]);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    label,
  ).toBe(true);
}
async function closeRegistrations(page: Page) {
  await loginAdmin(page.request);
  await archiveDemo(page.request);
  await page.context().clearCookies();
}

test("selos: cada jornada aplica suas cores, sem tocar em selos e textos", async ({
  page,
}, info) => {
  test.setTimeout(180_000);
  await closeRegistrations(page);
  await page.goto("/");
  await expectTheme(page, "institucional");
  const button = page.getByRole("link", { name: "Conheça nossas jornadas" });
  const band = page.locator("#trajetoria");
  await expect(button).toHaveCSS("background-color", purple);
  await expect(band).toHaveCSS("background-color", purple);
  // Carrega as imagens antes das capturas; as ocultas na largura atual não são baixadas.
  for (const image of await page.locator("main img:visible, .footer img:visible").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
  const text = await page.locator("main").innerText();
  const sealColors = () =>
    page
      .locator("main .theme-seal > circle")
      .evaluateAll((items) => items.map((item) => getComputedStyle(item).fill));
  const originalSeals = await sealColors();
  const capture = async (id: string) => {
    for (const [label, width] of info.project.name === "mobile"
      ? ([["celular", 390]] as const)
      : ([["computador", 1440], ["tablet", 768]] as const)) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => {
        (document.activeElement as HTMLElement)?.blur();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await page.mouse.move(0, 0);
      await page.screenshot({ path: `tmp/tema-${id}-${label}.png`, fullPage: true });
      await page.screenshot({ path: `tmp/tema-${id}-${label}-abertura.png` });
    }
  };
  await capture("institucional");
  for (const id of seals) {
    const { primary } = formationOf(id).palette;
    await seal(page, id).click();
    await expectTheme(page, id);
    await expect(page).toHaveURL(/:3100\/$/);
    await expect(page.getByRole("button", { pressed: true })).toHaveCount(1);
    await expect(seal(page, id)).toHaveAttribute("aria-pressed", "true");
    for (const element of [button, band])
      await expect(element).toHaveCSS("background-color", rgb(primary));
    // Títulos e logo da Jornada acompanham o tema, na tonalidade escura; os selos não mudam.
    const tone = rgb(portalThemeColors[id]!["--portal-primary-text"] ?? "#533A91");
    for (const element of ["#o-projeto h2", ".header-logo", "main .journey-brand"])
      await expect(page.locator(element)).toHaveCSS("color", tone);
    expect(await sealColors()).toEqual(originalSeals);
    // O símbolo do cabeçalho passa a ser o da formação em destaque.
    await expect(page.locator(".header-mark")).toHaveAttribute("data-journey", id);
    await expect(page.locator(".header-mark")).toHaveAttribute(
      "title",
      `Formação em destaque: ${formationOf(id).title}`,
    );
    await expectAccessible(page, id);
    await capture(id);
  }
  // Segundo clique no mesmo selo e botão de restaurar voltam ao padrão.
  await seal(page, "mulher").click();
  await expectTheme(page, "institucional");
  await seal(page, "antirracista").click();
  await page.getByRole("button", { name: "Restaurar cores institucionais" }).click();
  await expectTheme(page, "institucional");
  await expect(button).toHaveCSS("background-color", purple);
  await expect(page.locator(".header-mark")).not.toHaveAttribute("data-journey");
  expect(await page.locator("main").innerText()).toBe(text);
});

test("escolha acompanha a navegação e a recarga; formações e áreas internas mantêm as suas cores", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await closeRegistrations(page);
  await page.goto("/");
  await seal(page, "antirracista").focus();
  await page.keyboard.press("Space");
  await expectTheme(page, "antirracista");
  const coral = rgb(formationOf("antirracista").palette.primary);
  // O servidor já entrega a página na cor escolhida.
  expect(await (await page.request.get("/como-funciona")).text()).toContain(
    'data-portal-theme="antirracista"',
  );
  await page.reload();
  await expect(seal(page, "antirracista")).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Conheça nossas jornadas" }).click();
  const tab = page.getByRole("tab", { name: "Jornadas Formativas" });
  await expect(tab).toHaveCSS("background-color", coral);
  // Cada temática segue com a própria cor.
  await expect(page.locator("#tematicas a").first()).toHaveCSS(
    "background-color",
    rgb(formationOf("sustentavel").palette.primary),
  );
  await expectAccessible(page, "como-funciona");
  await page.goto("/eventos");
  await expectTheme(page, "antirracista");
  await expectAccessible(page, "eventos");
  for (const [path, theme] of [
    ["/formacoes/sustentavel", "sustentavel"],
    ["/formacoes/mulher", "mulher"],
    ["/formacoes/diretores", "institucional"],
  ]) {
    await page.goto(path);
    await expectTheme(page, theme);
    await expect(page.getByRole("button", { name: "Restaurar cores institucionais" })).toHaveCount(0);
    await expectAccessible(page, path);
  }
  await page.goto("/entrar");
  await expectTheme(page, "antirracista");
  await expectAccessible(page, "entrar");

  // Área interna: cabeçalho e rodapé no tema, conteúdo no padrão operacional.
  await onboard(page.request);
  await page.goto("/participante/inscricoes");
  await expectTheme(page, "antirracista");
  await expect(page.locator(".account-menu a[aria-current]")).toHaveCSS("background-color", purple);
  await expectAccessible(page, "participante");
  await page.getByRole("button", { name: "Restaurar cores institucionais" }).click();
  await expectTheme(page, "institucional");
  expect((await page.context().cookies()).some(({ name }) => name === "portal-tema")).toBe(false);
});

test("inscrições abertas definem a identidade conforme o evento exibido", async ({ page }) => {
  test.setTimeout(120_000);
  await loginAdmin(page.request);
  await archiveDemo(page.request);
  await publishToday(page.request, "paz", "Encontro Sintético Encerrado", { closed: true });
  await page.goto("/");
  await expectTheme(page, "institucional");
  await seal(page, "paz").click();
  const next = page.getByRole("button", { name: "Próximo evento" });

  // Um evento aberto prevalece sobre a escolha manual na home.
  await publishToday(page.request, "mulher", "A Edição Sintética");
  await page.goto("/");
  await expectTheme(page, "mulher");
  await expect(next).toHaveCount(0);
  await expect(page.locator("#abertura-titulo")).toHaveCount(0);
  await expectAccessible(page, "evento único");
  await page.goto("/como-funciona");
  await expectTheme(page, "paz");

  // Dois eventos da mesma formação: mesma identidade.
  await publishToday(page.request, "mulher", "B Edição Sintética");
  await page.goto("/");
  await expectTheme(page, "mulher");
  await next.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("B Edição Sintética");
  await expectTheme(page, "mulher");

  // Formações diferentes, uma delas sem identidade oficial: acompanha o evento exibido.
  await publishToday(page.request, "sustentavel", "C Edição Sintética");
  const directors = await publishToday(page.request, "diretores", "D Edição Sintética");
  await page.goto("/");
  for (const [title, theme] of [
    ["A", "mulher"],
    ["B", "mulher"],
    ["C", "sustentavel"],
    ["D", "institucional"],
    ["A", "mulher"],
  ]) {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(`${title} Edição Sintética`);
    await expectTheme(page, theme);
    await next.click();
  }
  await page.getByRole("button", { name: "Evento anterior" }).click();
  await expectTheme(page, "mulher");
  await expect(page.getByRole("link", { name: "Inscrever-se" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Conhecer o evento" })).toBeVisible();
  // A página do evento usa a identidade da sua formação.
  await page.goto(`/eventos/${directors}`);
  await expectTheme(page, "institucional");
});

test("troca automática: sem inscrições abertas, a home alterna as cores até a pessoa parar", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await closeRegistrations(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expectTheme(page, "institucional");
  // Depois do tempo da institucional, entra uma jornada, sem gravar a preferência.
  await expect(portal(page)).not.toHaveAttribute("data-portal-theme", "institucional", {
    timeout: 12_000,
  });
  await expect(page.getByRole("button", { pressed: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Parar troca de cores" }).click();
  await expectTheme(page, "institucional");
  await expect(page.getByRole("button", { name: "Parar troca de cores" })).toHaveCount(0);
  expect((await page.context().cookies()).some(({ name }) => name === "portal-tema")).toBe(false);
  // Com movimento reduzido, não há troca.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(page.getByRole("button", { name: "Parar troca de cores" })).toHaveCount(0);
});

test("movimento: selos animados e troca suave; a preferência reduzida desliga os dois", async ({
  page,
}, info) => {
  await closeRegistrations(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const running = () =>
    page
      .locator("main [role=group]")
      .evaluate((group) =>
        group
          .getAnimations({ subtree: true })
          .filter((item) => item.effect?.getComputedTiming().iterations === Infinity).length,
      );
  expect(await running()).toBe(8);
  const button = seal(page, "mulher");
  const tooltip = button.getByText(formationOf("mulher").title, { exact: true });
  await expect(tooltip).toHaveCSS("opacity", "0");
  if (info.project.name === "desktop") {
    await button.hover();
    await expect(tooltip).toHaveCSS("opacity", "1");
    await expect(button).toHaveCSS("scale", "1.05");
    await expect(button).toHaveCSS("cursor", "pointer");
  }
  await button.click();
  // Durante a troca, a cor passa por valores intermediários, sem recarregar.
  const steps = await page.evaluate(async () => {
    const target = document.querySelector(".portal-theme")!;
    return target.getAnimations().map((item) => item.effect?.getComputedTiming().duration);
  });
  expect(steps.length).toBeGreaterThan(10);
  expect(new Set(steps)).toEqual(new Set([400]));
  await expect(page.locator("#trajetoria")).toHaveCSS(
    "background-color",
    rgb(formationOf("mulher").palette.primary),
  );
  // O selo escolhido para de pulsar.
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await button.click();
  await expect(page.locator("#trajetoria")).toHaveCSS("background-color", purple);
});