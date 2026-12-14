import {
  test,
  expect,
  onboard,
  apiPost,
  loginParticipant,
  seedParticipantRecords,
  origin,
  loginAdmin,
} from "./fixtures";
import AxeBuilder from "@axe-core/playwright";

test("cancelamento do último registro de um ano adicional preserva a aba e o vazio acessível", async ({
  page,
}) => {
  await onboard(page.request);
  await loginAdmin(page.request);
  const state = await (await page.request.get("/api/portal?detalhes=1")).json();
  const event = {
    ...state.events[0],
    id: "evento-ano-adicional",
    title: "Encontro Exemplo de ano adicional",
    date: "2028-01-20",
    registrationStart:"2020-01-01",registrationEnd:"2028-01-19",
    activities: [],
  };
  expect(
    (
      await apiPost(page.request, "/api/portal", { type: "save-event", event })
    ).status(),
  ).toBe(200);
  expect((await apiPost(page.request,"/api/admin/jornadas",{action:"publish",id:event.id,expectedRevision:1})).status()).toBe(200);
  await loginParticipant(page.request);
  const { account } = await (await page.request.get("/api/acesso")).json();
  const registration = {
    ...state.registrations.find(
      (r: { participantId: string }) => r.participantId === account.personId,
    ),
    id: "inscricao-ano-adicional",
    eventId: event.id,
    participantId: account.personId,
    professionalLinkId: account.links[0].id,
    activityIds: [],
    status: "inscrito",
  };
  expect(
    (
      await apiPost(page.request, "/api/portal", {
        type: "register",
        registration,
      })
    ).status(),
  ).toBe(200);
  await page.goto("/participante/inscricoes");
  await page.getByRole("tab", { name: "2028", exact: true }).click();
  const card = page
    .locator(".registration-card")
    .filter({ hasText: event.title });
  await expect(card).toHaveCount(1);
  await card
    .getByRole("button", { name: "Cancelar inscrição", exact: true })
    .click();
  await card
    .getByRole("button", { name: "Sim, cancelar inscrição", exact: true })
    .click();
  await expect(card).toHaveCount(0);
  await expect(
    page.getByRole("tab", { name: "2028", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(
    page.getByRole("heading", {
      name: "Nenhuma inscrição em 2028.",
      exact: true,
    }),
  ).toBeVisible();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.reload();
  await expect(
    page.getByRole("tab", { name: "2028", exact: true }),
  ).toHaveCount(0);
  await expect(page.getByText(event.title, { exact: true })).toHaveCount(0);
});

test("perfil é a entrada e o menu separa inscrições e certificados", async ({
  page,
}) => {
  await onboard(page.request);
  await page.goto("/participante");
  await expect(page).toHaveURL(/\/participante\/perfil$/);
  const menu = page.getByRole("navigation", { name: "Menu do participante" });
  await expect(menu.getByRole("link")).toHaveCount(3);
  await expect(
    menu.getByRole("link", { name: "Meu perfil", exact: true }),
  ).toBeVisible();
  await expect(
    menu.getByRole("link", {
      name: "Minhas Inscrições",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Alterar senha", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Sair", exact: true }),
  ).toBeVisible();
  await expect(
    page.locator(
      ".account-content input, .account-content select, .account-content form",
    ),
  ).toHaveCount(0);
  const certificates = menu.getByRole("link", {
    name: "Meus Certificados",
    exact: true,
  });
  await expect(certificates.locator("svg")).toHaveCount(1);
  await certificates.click();
  await expect(page.locator(".account-content svg")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Meus Certificados",
  );
  await expect(
    page.getByRole("heading", {
      name: "Nenhum certificado disponível",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.locator(
      ".account-content input, .account-content select, .account-content form, .account-content [role=tab], .account-content a",
    ),
  ).toHaveCount(0);
  await menu
    .getByRole("link", { name: "Minhas Inscrições", exact: true })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Minhas Inscrições",
  );
  await menu.getByRole("link", { name: "Meu perfil", exact: true }).click();
  await expect(page).toHaveURL(/\/participante\/perfil$/);
  for (const [from, to] of [
    ["vinculos", "/participante/perfil"],
    ["historico", "/participante/inscricoes"],
    ["eventos", "/eventos"],
    ["suporte", "/participante/perfil"],
  ]) {
    await page.goto(`/participante/${from}`);
    await expect(page).toHaveURL(origin + to);
  }
});

test("inscrições anuais isolam titulares e certificados permanecem vazios sem downloads", async ({
  page,
  browser,
  request: anonymous,
}, info) => {
  await seedParticipantRecords();
  await onboard(page.request);
  await page.goto("/participante/inscricoes");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Minhas Inscrições",
  );
  const selected = String(
    new Intl.DateTimeFormat("pt-BR", {
      year: "numeric",
      timeZone: "America/Fortaleza",
    }).format(new Date()),
  );
  await expect(
    page.getByRole("tab", { name: selected, exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(
    page.getByRole("tab", { name: "2028", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Certificado aguardando disponibilização", { exact: true }),
  ).toHaveCount(0);
  await page.getByRole("tab", { name: "2027", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Nenhuma inscrição em 2027." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Baixar certificado" }),
  ).toHaveCount(0);
  await page.getByRole("tab", { name: "2025", exact: true }).click();
  await expect(
    page.getByText("Registro histórico de teste 2025", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Registro exclusivo de outra pessoa", { exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Baixar certificado", exact: true }),
  ).toHaveCount(0);
  const response = await page.request.get(
    "/api/participante/certificados/cert-own",
  );
  expect(response.status()).toBe(404);
  expect(response.headers()["cache-control"]).toContain("no-store");
  const records = await (
    await page.request.get(
      "/api/participante/registros?personId=outra-pessoa-demo",
    )
  ).json();
  expect(
    records.records.some(
      (r: { title: string }) =>
        r.title === "Registro exclusivo de outra pessoa",
    ),
  ).toBe(false);
  expect(JSON.stringify(records)).not.toContain("storageKey");
  expect(JSON.stringify(records)).not.toContain("portal.sqlite");
  expect(
    records.records.every(
      (r: { certificate: unknown; registrationStatus: string }) =>
        r.certificate === null && r.registrationStatus !== "cancelado",
    ),
  ).toBe(true);
  expect(
    records.records.filter(
      (r: { registrationId: string }) =>
        r.registrationId === "inscricao-demo-2",
    ),
  ).toHaveLength(1);
  for (const id of [
    "cert-other",
    "cert-missing",
    "cert-revoked",
    "cert-unsafe",
    "inexistente",
  ])
    expect(
      (await page.request.get(`/api/participante/certificados/${id}`)).status(),
      id,
    ).toBe(404);
  expect((await anonymous.get("/api/participante/registros")).status()).toBe(
    401,
  );
  expect(
    (await anonymous.get("/api/participante/certificados/cert-own")).status(),
  ).toBe(401);
  const other = await browser.newContext({ baseURL: origin });
  await onboard(other.request, "00000000001");
  expect(
    (
      await other.request.get("/api/participante/certificados/cert-own")
    ).status(),
  ).toBe(404);
  expect(
    (
      await other.request.get("/api/participante/certificados/cert-other")
    ).status(),
  ).toBe(404);
  await other.close();
  await page.getByRole("tab", { name: "2025", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "2026", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await page.getByRole("tab", { name: "2025", exact: true }).click();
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
    path: `tmp/inscricoes-separadas-${info.project.name}.png`,
    fullPage: true,
  });
  await page
    .getByRole("link", { name: "Meus Certificados", exact: true })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Nenhum certificado disponível",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.locator(
      ".account-content input, .account-content select, .account-content form, .account-content [role=tab], .account-content a",
    ),
  ).toHaveCount(0);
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
    path: `tmp/certificados-vazios-${info.project.name}.png`,
    fullPage: true,
  });
  const logout = await apiPost(page.request, "/api/acesso", {
    action: "logout",
  });
  expect(logout.status()).toBe(200);
  expect(
    (
      await page.request.get("/api/participante/certificados/cert-own")
    ).status(),
  ).toBe(401);
  await loginParticipant(page.request);
});
