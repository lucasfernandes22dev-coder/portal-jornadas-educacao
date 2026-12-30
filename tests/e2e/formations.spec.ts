import { test, expect, archiveDemo, demoIds, loginAdmin, loginParticipant, onboard, publishToday } from "./fixtures";
import type { Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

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
  // As seções da home ficam em `.home-snap` (display: contents), que marca a parada da rolagem.
  await expect(page.locator("main > .home-snap > section").nth(1)).toHaveId("o-projeto");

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

test("Jornadas: três abas por clique, teclado e endereço levam às oito formações", async ({
  page,
}, info) => {
  await page.goto("/");
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: "Abrir menu" }).click();
  await page
    .getByRole("navigation", { name: "Navegação principal" })
    .getByRole("link", { name: "Jornadas", exact: true })
    .click();
  await expect(page.getByText("Conheça nossos projetos e formações")).toHaveCount(0);
  await expect(page.getByRole("tab")).toContainText(["4 formações", "2 formações", "2 formações"]);
  const tab = (name: string) => page.getByRole("tab", { name });
  const cards = page.getByRole("tabpanel").locator("[data-formation]");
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
  await cards.getByRole("link", { name: /Espanhol/ }).click();
  await expect(page).toHaveURL(/\/formacoes\/espanhol$/);

  for (const id of [
    "paz",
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
  await page.getByRole("link", { name: "Jornadas", exact: true }).last().click();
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
  // No computador, logo abaixo do cabeçalho do portal; no celular, só a barra fica fixa.
  await expect
    .poll(async () => Math.round((await bar.boundingBox())!.y))
    .toBe(info.project.name === "mobile" ? 0 : 81);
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
  await expect(page.locator("#apresentacao").getByRole("link", { name: "Inscrever-se" })).toHaveAttribute(
    "href",
    "/entrar?proximo=%2Feventos%2Fpraticas-antirracistas",
  );
  // Evento lotado não dá acesso à inscrição.
  await page.goto("/formacoes/mulher");
  await expect(
    page.locator("#apresentacao").getByText("Inscrições em breve", { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Inscrever-se" })).toHaveCount(0);
});

test("Escola Sustentável: seções, inscrição, cartilha e blocos sem conteúdo ocultos", async ({
  page,
}, info) => {
  await page.goto("/formacoes/sustentavel");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Escola Sustentável");
  await expect(page.getByText("Educar no presente. Transformar o futuro.")).toBeVisible();
  await expect(page.getByRole("img", { name: /^Arte oficial/ })).toHaveCount(0);
  await expect(page.locator("#sobre header h2 + .theme-seal.theme-sustentavel")).toBeVisible();
  await expect(page.locator("#sobre .journey-brand")).toHaveCount(0);
  await expect(page.locator("main h2:not(dialog h2)")).toHaveText([
    "Conheça a Escola Sustentável",
    "Objetivos da formação",
    "Os três pilares da sustentabilidade",
    "Sustentabilidade na prática escolar",
    "Histórico das edições",
    "Galeria de fotos",
    "Cartilhas e materiais pedagógicos",
    "Realização institucional",
  ]);
  for (const id of ["numeros", "inscricoes"])
    await expect(page.locator(`#${id}`)).toHaveCount(0);
  // Edições de 2024 e 2026, a mais recente primeiro à vista.
  const history = page.locator("#edicoes");
  await expect(history.getByRole("tab")).toHaveText(["2024", "2026"]);
  await expect(history).toContainText("Consumo, descarte e cultura ambiental");
  // Avaliação de 2026: respondentes em destaque e três notas, na escala de 0 a 10.
  // No mesmo painel da edição.
  const ratings = history.getByRole("tabpanel").locator("#avaliacoes");
  await expect(ratings.getByRole("heading", { level: 3 })).toHaveText(
    "A formação na visão dos participantes",
  );
  await expect(ratings).toContainText("QUEM PARTICIPA, AVALIA");
  await expect(ratings).toContainText("383 participantes responderam à avaliação");
  await expect(ratings.locator("dt")).toHaveText([
    "Satisfação geral do evento",
    "Média pedagógica",
    "Média logística",
  ]);
  await expect(ratings.locator("dd")).toHaveText(["9,45de 0 a 10", "9,46de 0 a 10", "9,19de 0 a 10"]);
  expect(
    await ratings
      .locator("dd > span > span")
      .evaluateAll((bars) => bars.map((bar) => (bar as HTMLElement).style.width)),
  ).toEqual(["94.5%", "94.6%", "91.9%"]);
  await history.screenshot({ path: `tmp/sustentavel-avaliacao-${info.project.name}.png` });
  await history.getByRole("tab", { name: "2024" }).click();
  await expect(ratings).toHaveCount(0);
  await expect(history.getByRole("tabpanel")).toContainText("Edição realizada em 2024");
  await expect(history).not.toContainText("Consumo, descarte");
  await expect(page.locator("#praticas img")).toHaveCount(0);
  await expect(page.locator("#realizacao")).toContainText("Universidade Federal da Paraíba (UFPB)");

  // Sem a barra de atalhos; o cabeçalho do portal e a trilha continuam.
  await expect(page.locator(".formation-bar")).toHaveCount(0);
  await expect(page.locator(".site-header")).toBeVisible();
  await expect(page.locator(".breadcrumb")).toBeVisible();

  const materials = page.locator("#materiais");
  await expect(materials).toContainText("PDF · 3,3 MB · 33 páginas");
  const href = "/materiais/cartilha-escola-sustentavel-2026.pdf";
  await expect(materials.getByRole("link", { name: /^Visualizar/ })).toHaveAttribute("href", href);
  const download = page.waitForEvent("download");
  await materials.getByRole("link", { name: /^Baixar/ }).click();
  expect((await download).suggestedFilename()).toBe("cartilha-escola-sustentavel-2026.pdf");
  const file = await page.request.get(href);
  expect(file.headers()["content-type"]).toContain("application/pdf");

  // Galeria: começa em 2026, com miniaturas, pausa e escolha pela grade.
  const gallery = page.locator("#galeria");
  const year = (value: string) => gallery.getByRole("tab", { name: value });
  await expect(gallery.getByRole("tab")).toHaveText(["2024", "2026"]);
  await expect(year("2026")).toHaveAttribute("aria-selected", "true");
  expect(await gallery.locator('img[src*="2024"]').count()).toBe(0);
  const carousel = page.getByRole("region", { name: "Fotos da edição de 2026" });
  await carousel.scrollIntoViewIfNeeded();
  // Com movimento reduzido começa parada; o botão alterna entre reproduzir e pausar.
  await carousel.getByRole("button", { name: "Reproduzir" }).click();
  await carousel.getByRole("button", { name: "Pausar" }).click();
  await expect(carousel.getByRole("button", { name: "Reproduzir" })).toBeVisible();
  await expect(carousel.getByRole("button", { name: /^Mostrar foto/ })).toHaveCount(11);
  await carousel.getByRole("button", { name: "Mostrar foto 8 de 11" }).click();
  await expect(carousel).toContainText("Foto 8 de 11: Vista da plateia");
  await carousel.getByRole("button", { name: "Ver galeria" }).click();
  const picker = page.getByRole("dialog", { name: "Galeria de fotos" });
  await expect(picker.getByRole("img")).toHaveCount(11);
  await picker.getByRole("img").first().click();
  await expect(picker).toBeHidden();
  await expect(carousel).toContainText("Foto 1 de 11:");
  await expect
    .poll(() =>
      carousel
        .locator('img[data-active="true"]')
        .evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
  await carousel.screenshot({ path: `tmp/sustentavel-galeria-${info.project.name}.png` });
  // Trocar o ano substitui todas as fotos e volta à primeira, também pelo teclado.
  await carousel.getByRole("button", { name: "Mostrar foto 5 de 11" }).click();
  await year("2024").click();
  const older = page.getByRole("region", { name: "Fotos da edição de 2024" });
  await expect(older).toContainText("Foto 1 de 7:");
  await expect(older.getByRole("button", { name: /^Mostrar foto/ })).toHaveCount(7);
  await expect(gallery.locator('img[src*="2026"]')).toHaveCount(0);
  await expectAccessible(page);
  await gallery.screenshot({ path: `tmp/sustentavel-2024-${info.project.name}.png` });
  await year("2024").press("ArrowRight");
  await expect(year("2026")).toBeFocused();
  await expect(carousel).toContainText("Foto 1 de 11:");
  await expect(gallery.locator('img[src*="2024"]')).toHaveCount(0);
  await year("2024").click();
  await page.reload();
  await expect(year("2026")).toHaveAttribute("aria-selected", "true");
  await expect(carousel).toContainText("Foto 1 de 11:");

  // Exemplo aberto da base: inscrição na abertura.
  const target = "/entrar?proximo=%2Feventos%2Fterritorios-sustentaveis";
  await expect(
    page.locator("#apresentacao").getByRole("link", { name: "Inscrever-se" }),
  ).toHaveAttribute("href", target);
  for (const width of info.project.name === "mobile" ? [320, 390] : [768, 1010, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expectAccessible(page);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({ path: `tmp/sustentavel-${width}.png`, fullPage: true });
  }

  await loginAdmin(page.request);
  await archiveDemo(page.request);
  await page.reload();
  await expect(page.locator("#apresentacao").getByText("Inscrições em breve", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Inscrever-se" })).toHaveCount(0);
});

test("Minha Escola é Antirracista: seções, edição de 2025, galeria, cartilha e inscrição", async ({
  page,
}, info) => {
  await page.goto("/formacoes/antirracista");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Minha Escola é Antirracista");
  const opening = page.locator("#apresentacao");
  await expect(opening).toContainText("Educar para a diversidade. Transformar pela equidade.");
  await expect(opening).toContainText("Construindo uma educação comprometida com a igualdade racial");
  await expect(page.getByRole("img", { name: /^Arte oficial/ })).toHaveCount(0);
  await expect(page.locator("#sobre header h2 + .theme-seal.theme-antirracista")).toBeVisible();
  await expect(page.locator("main h2:not(dialog h2)")).toHaveText([
    "Conheça a Minha Escola é Antirracista",
    "Objetivos da formação",
    "Pilares da educação antirracista",
    "Educação antirracista na prática escolar",
    "Histórico das edições",
    "Galeria de fotos",
    "Cartilhas e materiais pedagógicos",
    "Realização e colaboração institucional",
  ]);
  for (const id of ["numeros", "avaliacoes", "inscricoes"])
    await expect(page.locator(`#${id}`)).toHaveCount(0);
  await expect(page.locator(".formation-bar")).toHaveCount(0);
  await expect(
    page.getByRole("img", { name: /Reconhecer, Valorizar e Transformar .* Educação Antirracista/ }),
  ).toBeVisible();
  // Uma só edição: o ano aparece em destaque, sem botões.
  await expect(page.locator("#edicoes")).toContainText("2025");
  await expect(page.locator("#edicoes, #galeria").getByRole("tab")).toHaveCount(0);
  await expect(page.locator("#edicoes")).not.toContainText("Eixo temático");

  const carousel = page.getByRole("region", { name: "Fotos da edição de 2025" });
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel.getByRole("button", { name: /^Mostrar foto/ })).toHaveCount(7);
  await carousel.getByRole("button", { name: "Mostrar foto 7 de 7" }).click();
  await expect(carousel).toContainText("Foto 7 de 7: Três participantes");
  await carousel.getByRole("button", { name: "Ver galeria" }).click();
  await expect(page.getByRole("dialog", { name: "Galeria de fotos" }).getByRole("img")).toHaveCount(7);
  await page.keyboard.press("Escape");

  const materials = page.locator("#materiais");
  await expect(materials).toContainText("PDF · 8 MB · 46 páginas");
  await expect(materials.getByRole("link", { name: /^Visualizar/ })).toHaveAttribute(
    "href",
    "/materiais/cartilha-minha-escola-e-antirracista-2025.pdf",
  );
  const download = page.waitForEvent("download");
  await materials.getByRole("link", { name: /^Baixar/ }).click();
  expect((await download).suggestedFilename()).toBe("cartilha-minha-escola-e-antirracista-2025.pdf");
  await expect(page.locator("#realizacao")).toContainText("Mulher e da Diversidade Humana (SEMDH)");

  for (const width of info.project.name === "mobile" ? [320, 390] : [768, 1010, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expectAccessible(page);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({ path: `tmp/antirracista-${width}.png`, fullPage: true });
  }

  await expect(opening.getByRole("link", { name: "Inscrever-se" })).toBeVisible();
  await loginAdmin(page.request);
  await archiveDemo(page.request);
  await page.reload();
  await expect(opening.getByText("Inscrições em breve", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Inscrever-se" })).toHaveCount(0);
});

test("Violência contra a Mulher: seções, avaliação de 2026, galeria e cartilha", async ({ page }, info) => {
  await page.goto("/formacoes/mulher");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /^Prevenção e Enfrentamento à Violência contra a Mulher$/i,
  );
  const opening = page.locator("#apresentacao");
  await expect(opening).toContainText("Educar para o respeito. Transformar para proteger.");
  await expect(opening).toContainText("Fortalecendo o papel da educação na prevenção");
  await expect(page.getByRole("img", { name: /^Arte oficial/ })).toHaveCount(0);
  await expect(page.locator("#sobre header h2 + .theme-seal.theme-mulher")).toBeVisible();
  await expect(page.locator("main h2:not(dialog h2)")).toHaveText([
    "Conheça a formação",
    "Objetivos da formação",
    "Pilares da formação",
    "Da formação à prática escolar",
    "Histórico das edições",
    "Galeria de fotos",
    "Cartilhas e materiais pedagógicos",
    "Realização institucional",
  ]);
  for (const id of ["numeros", "inscricoes"])
    await expect(page.locator(`#${id}`)).toHaveCount(0);
  await expect(page.locator(".formation-bar")).toHaveCount(0);
  await expect(
    page.getByRole("img", { name: /Prevenir, Acolher e Enfrentar .* Educação para.o.respeito/ }),
  ).toBeVisible();

  const history = page.locator("#edicoes");
  await expect(history).toContainText("2026");
  await expect(page.locator("#edicoes, #galeria").getByRole("tab")).toHaveCount(0);
  await expect(history).not.toContainText("Eixo temático");
  const ratings = history.locator("#avaliacoes");
  await expect(ratings).toContainText("511 participantes no evento");
  await expect(ratings).not.toContainText("responderam");
  await expect(ratings.locator("dd")).toHaveText(["97%", "9,67de 0 a 10", "9,44de 0 a 10"]);
  await expect(ratings).toContainText("A formação apresentou resultados positivos");

  const carousel = page.getByRole("region", { name: "Fotos da edição de 2026" });
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel.getByRole("button", { name: /^Mostrar foto/ })).toHaveCount(15);
  await carousel.getByRole("button", { name: "Mostrar foto 15 de 15" }).click();
  await expect(carousel).toContainText("Foto 15 de 15: Palestrante de casaco vermelho");

  const materials = page.locator("#materiais");
  for (const text of ["2ª edição", "· 2025", "PDF · 1,3 MB · 28 páginas"])
    await expect(materials).toContainText(text);
  const file = "cartilha-prevencao-violencia-contra-a-mulher-2025.pdf";
  await expect(materials.getByRole("link", { name: /^Visualizar/ })).toHaveAttribute(
    "href",
    `/materiais/${file}`,
  );
  const download = page.waitForEvent("download");
  await materials.getByRole("link", { name: /^Baixar/ }).click();
  expect((await download).suggestedFilename()).toBe(file);
  await expect(page.locator("#realizacao")).toContainText("SEE/PB");
  await expect(page.locator("#realizacao")).toContainText("GEFDP");

  // Exemplo lotado da base: sem acesso à inscrição.
  await expect(opening.getByText("Inscrições em breve", { exact: true })).toBeVisible();
  for (const width of info.project.name === "mobile" ? [320, 390] : [768, 1010, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expectAccessible(page);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({ path: `tmp/mulher-${width}.png`, fullPage: true });
  }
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
