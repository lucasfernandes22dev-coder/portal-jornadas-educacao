import {
  test,
  expect,
  origin,
  apiPost,
  loginAdmin,
  onboard,
  loginParticipant,
} from "./fixtures";
import ExcelJS from "exceljs";
import AxeBuilder from "@axe-core/playwright";
import {
  institutions,
  academicOptions,
  representativeOptions,
} from "../../src/data/demo";
const person = {
  name: "Profissional Exemplo C",
  cpf: "00000000002",
  email: "c@example.com",
  phone: "(00) 00000-0000",
  academic: academicOptions[0],
  nationality: "",
  gender: "",
  links: [
    {
      enrollment: "000020",
      inep: "00000001",
      gre: institutions[0].gre,
      city: institutions[0].cities[0].name,
      school: institutions[0].cities[0].schools[0],
      representative: representativeOptions[0],
    },
  ],
};

test("primeiro acesso exige só a senha e libera o painel; logout invalida a sessão", async ({
  page,
}) => {
  await page.goto("/participante/perfil");
  await expect(page).toHaveURL(/\/entrar$/);
  await page.getByLabel("CPF de exemplo").fill("00000000000");
  await page.getByLabel("Senha", { exact: true }).fill("Participante@2026!");
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page).toHaveURL(/participante\/alterar-senha/);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.screenshot({
    path: `tmp/v11-senha-${test.info().project.name}.png`,
    fullPage: true,
  });
  await page.goto("/participante/inscricoes");
  await expect(page).toHaveURL(/alterar-senha/);
  const early = await apiPost(page.context().request, "/api/acesso", {
    action: "confirm",
    privacy: true,
  });
  expect(early.status()).toBe(403);
  await page
    .getByLabel("Nova senha", { exact: true })
    .fill("Senha pessoal de teste 2026!");
  await page
    .getByLabel("Confirmar nova senha")
    .fill("Senha pessoal de teste 2026!");
  await page.getByRole("button", { name: "Salvar nova senha" }).click();
  await expect(page).toHaveURL(/\/participante\/perfil$/);
  await expect(
    page.getByRole("heading", { name: /Aviso de privacidade/ }),
  ).toBeVisible();
  const account = (await (await page.request.get("/api/acesso")).json())
    .account;
  expect(account.mustChange).toBe(false);
  expect(account.confirmed).toBe(false);
  await page.goto("/participante/conferir-cadastro");
  await expect(page).toHaveURL(/\/participante\/perfil$/);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.screenshot({
    path: `tmp/painel-sem-conferencia-${test.info().project.name}.png`,
    fullPage: true,
  });
  await page.getByRole("link", { name: "Meu perfil", exact: true }).click();
  await expect(page.locator(".account-content")).toContainText("00000000000");
  await expect(
    page.locator(".account-content input, .account-content form"),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Sair", exact: true }).click();
  await expect(page).toHaveURL(/\/entrar$/);
  await page.goto("/participante");
  await expect(page).toHaveURL(/\/entrar$/);
  const old = await apiPost(page.context().request, "/api/acesso", {
    action: "login",
    role: "participante",
    cpf: "00000000000",
    password: "Participante@2026!",
  });
  expect(old.status()).toBe(401);
  await loginParticipant(page.request);
  await page.goto("/participante/perfil");
  await expect(page).toHaveURL(/\/participante\/perfil$/);
});

test("servidor recusa operações de outra pessoa, administração e origem externa", async ({
  page,
  request: anonymous,
}) => {
  const request = page.context().request;
  const anon = await request.get("/api/admin/participantes");
  expect(anon.status()).toBe(401);
  await onboard(request);
  expect((await request.get("/api/admin/participantes")).status()).toBe(403);
  expect(
    (
      await apiPost(request, "/api/admin/participantes", {
        action: "create",
        person,
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await apiPost(request, "/api/portal", {
        type: "cancel",
        id: "inscricao-demo-1",
      })
    ).status(),
  ).toBe(404);
  const publicState = await (await request.get("/api/portal")).json();
  expect(
    publicState.registrations.find(
      (r: { participantId: string }) => r.participantId === "outra-pessoa-demo",
    ),
  ).toBeUndefined();
  expect(
    (
      await request.post("/api/acesso", {
        headers: { Origin: "https://externo.example" },
        data: { action: "logout" },
      })
    ).status(),
  ).toBe(403);
  const account = (await (await request.get("/api/acesso")).json()).account;
  expect(account.hash).toBeUndefined();
  const registration = {
    id: "seguranca-inscricao",
    eventId: "dialogos-para-a-paz",
    participantId: "outra-pessoa-demo",
    professionalLinkId: "vinculo-outra-pessoa-demo",
    enrollment: "000999",
    activityIds: [],
    status: "inscrito",
    gre: person.links[0].gre,
    city: person.links[0].city,
    school: person.links[0].school,
    academic: academicOptions[0],
    representative: representativeOptions[0],
    nationality: "",
    gender: "",
  };
  expect(
    (
      await apiPost(request, "/api/portal", { type: "register", registration })
    ).status(),
  ).toBe(403);
  registration.participantId = account.personId;
  expect(
    (
      await apiPost(request, "/api/portal", { type: "register", registration })
    ).status(),
  ).toBe(403);
  registration.professionalLinkId = account.links[0].id;
  expect(
    (
      await apiPost(request, "/api/portal", { type: "register", registration })
    ).status(),
  ).toBe(200);
  const mine = (
    await (await request.get("/api/portal")).json()
  ).registrations.find((r: { id: string }) => r.id === registration.id);
  expect(mine.enrollment).toBe("000001");
  const anonymousState = await (await anonymous.get("/api/portal")).json();
  expect(
    anonymousState.registrations.every(
      (r: { enrollment?: string; professionalLinkId?: string }) =>
        r.enrollment === undefined && r.professionalLinkId === undefined,
    ),
  ).toBe(true);
  const other = await request.get(
    "/api/admin/participantes?id=conta-outra-pessoa-demo",
  );
  expect(other.status()).toBe(403);
  expect(
    (
      await apiPost(request, "/api/acesso", {
        action: "links",
        links: [{ ...account.links[0], id: "vinculo-outra-pessoa-demo" }],
      })
    ).status(),
  ).toBe(403);
  await page.goto("/admin");
  await expect(page).toHaveURL(/admin\/entrar/);
});

test("admin cria com múltiplos vínculos, edita, redefine, bloqueia e audita", async ({
  page,
  browser,
}) => {
  const request = page.context().request;
  await loginAdmin(request);
  const created = await apiPost(request, "/api/admin/participantes", {
    action: "create",
    person: {
      ...person,
      links: [...person.links, { ...person.links[0], enrollment: "000021" }],
    },
  });
  expect(created.status()).toBe(200);
  const credential = (await created.json()).accounts[0];
  expect(credential.password.length).toBeGreaterThan(15);
  const user = await browser.newContext({ baseURL: origin });
  await onboard(user.request, person.cpf, credential.password);
  await page.goto("/admin/participantes");
  await page.getByLabel("Buscar por nome, CPF ou matrícula").fill("000020");
  await page
    .getByRole("button", { name: `Ver ${person.name}`, exact: true })
    .click();
  await expect(
    page.getByRole("region", { name: "Cadastro individual" }),
  ).toContainText("000021");
  await page.getByRole("button", { name: "Editar cadastro" }).click();
  await page.getByLabel("Nome completo").fill("Profissional Exemplo C Editado");
  await page
    .getByRole("button", { name: "Salvar participante", exact: true })
    .click();
  await expect(
    page.getByRole("region", { name: "Cadastro individual" }),
  ).toContainText("Profissional Exemplo C Editado");
  await page
    .getByRole("button", { name: "Redefinir senha", exact: true })
    .click();
  await page.getByRole("button", { name: "Confirmar redefinição" }).click();
  await expect(page.getByRole("status").last()).toContainText(
    "Senha temporária",
  );
  const reset = await apiPost(request, "/api/admin/participantes", {
    action: "reset",
    id: credential.id,
  });
  expect(reset.status()).toBe(200);
  const temporary = (await reset.json()).password;
  expect(
    (await (await user.request.get("/api/acesso")).json()).account,
  ).toBeNull();
  expect(
    (
      await apiPost(user.request, "/api/acesso", {
        action: "login",
        role: "participante",
        cpf: person.cpf,
        password: "Senha pessoal de teste 2026!",
      })
    ).status(),
  ).toBe(401);
  await apiPost(request, "/api/admin/participantes", {
    action: "block",
    id: credential.id,
  });
  expect(
    (
      await apiPost(user.request, "/api/acesso", {
        action: "login",
        role: "participante",
        cpf: person.cpf,
        password: temporary,
      })
    ).status(),
  ).toBe(401);
  await apiPost(request, "/api/admin/participantes", {
    action: "unblock",
    id: credential.id,
  });
  const access = await apiPost(user.request, "/api/acesso", {
    action: "login",
    role: "participante",
    cpf: person.cpf,
    password: temporary,
  });
  expect(access.status()).toBe(200);
  expect((await access.json()).next).toContain("alterar-senha");
  const userPage = await user.newPage();
  await userPage.goto("/participante/perfil");
  await expect(userPage).toHaveURL(/participante\/alterar-senha$/);
  await userPage
    .getByLabel("Nova senha", { exact: true })
    .fill("Outra senha pessoal de teste 2026!");
  await userPage
    .getByLabel("Confirmar nova senha")
    .fill("Outra senha pessoal de teste 2026!");
  await userPage.getByRole("button", { name: "Salvar nova senha" }).click();
  await expect(userPage).toHaveURL(/\/participante\/perfil$/);
  const detail = await (
    await request.get(`/api/admin/participantes?id=${credential.id}`)
  ).json();
  expect(detail.account.hash).toBeUndefined();
  expect(detail.account.lastReset).toBeTruthy();
  expect(detail.audit.map((a: { action: string }) => a.action)).toEqual(
    expect.arrayContaining([
      "senha_redefinida",
      "acesso_bloqueado",
      "acesso_desbloqueado",
      "participante_editado",
    ]),
  );
  expect(JSON.stringify(detail.audit)).not.toContain(temporary);
  await user.close();
});

test("importação valida CSV e Excel antes de criar contas; lote duplicado é rejeitado", async ({
  page,
}) => {
  const request = page.context().request;
  await loginAdmin(request);
  const bad = await request.post("/api/admin/participantes", {
    headers: { Origin: origin },
    multipart: {
      file: {
        name: "invalido.csv",
        mimeType: "text/csv",
        buffer: Buffer.from("nome;cpf\nPessoa;123"),
      },
    },
  });
  expect(bad.status()).toBe(200);
  expect((await bad.json()).canImport).toBe(false);
  const wb = new ExcelJS.Workbook();
  const sheet = wb.addWorksheet("Fictícios");
  sheet.addRow([
    "nome",
    "cpf",
    "email",
    "Código INEP",
    "matricula",
    "gre",
    "cidade",
    "escola",
  ]);
  sheet.addRow([
    person.name,
    person.cpf,
    person.email,
    "00000001",
    "000030",
    person.links[0].gre,
    person.links[0].city,
    person.links[0].school,
  ]);
  sheet.addRow([
    person.name,
    person.cpf,
    person.email,
    "00000002",
    "000031",
    person.links[0].gre,
    person.links[0].city,
    person.links[0].school,
  ]);
  const preview = await request.post("/api/admin/participantes", {
    headers: { Origin: origin },
    multipart: {
      file: {
        name: "ficticios.xlsx",
        mimeType:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        buffer: Buffer.from(await wb.xlsx.writeBuffer()),
      },
    },
  });
  expect(preview.status()).toBe(200);
  const { token, counts } = await preview.json();
  expect(counts.novo).toBe(1);
  expect(counts.vinculo).toBe(1);
  expect(
    (await (await request.get("/api/admin/participantes")).json()).accounts,
  ).toHaveLength(2);
  expect(
    (
      await apiPost(request, "/api/admin/participantes", {
        action: "import",
        token,
        confirmed: true,
      })
    ).status(),
  ).toBe(200);
  expect(
    (
      await apiPost(request, "/api/admin/participantes", {
        action: "import",
        token,
        confirmed: true,
      })
    ).status(),
  ).toBe(410);
  expect(
    (await (await request.get("/api/admin/participantes")).json()).accounts,
  ).toHaveLength(3);
});

test("login genérico limita tentativas e não distingue CPF inexistente de senha errada", async ({
  page,
}) => {
  const request = page.context().request;
  const a = await apiPost(request, "/api/acesso", {
    action: "login",
    role: "participante",
    cpf: "00000000000",
    password: "Senha incorreta de teste",
  });
  const b = await apiPost(request, "/api/acesso", {
    action: "login",
    role: "participante",
    cpf: "00000000999",
    password: "Senha incorreta de teste",
  });
  expect(a.status()).toBe(401);
  expect(await a.json()).toEqual(await b.json());
  for (let i = 0; i < 4; i++)
    expect(
      (
        await apiPost(request, "/api/acesso", {
          action: "login",
          role: "participante",
          cpf: "00000000000",
          password: "Senha incorreta de teste",
        })
      ).status(),
    ).toBe(401);
  expect(
    (
      await apiPost(request, "/api/acesso", {
        action: "login",
        role: "participante",
        cpf: "00000000000",
        password: "Participante@2026!",
      })
    ).status(),
  ).toBe(429);
  const concurrent = await Promise.all(
    Array.from({ length: 6 }, () =>
      apiPost(request, "/api/acesso", {
        action: "login",
        role: "participante",
        cpf: "00000000888",
        password: "Senha incorreta de teste",
      }),
    ),
  );
  expect(concurrent.filter((r) => r.status() === 401)).toHaveLength(5);
  expect(concurrent.filter((r) => r.status() === 429)).toHaveLength(1);
});

test("cadastro institucional é só leitura; múltiplos vínculos, inscrição e senha pessoal permanecem", async ({
  page,
  request: admin,
}) => {
  await loginAdmin(admin);
  const id = "conta-participante-demo";
  const initial = (
    await (await admin.get(`/api/admin/participantes?id=${id}`)).json()
  ).account;
  const otherGre = institutions[1];
  const updated = await apiPost(admin, "/api/admin/participantes", {
    action: "update",
    id,
    person: {
      ...initial,
      name: "Participante Exemplo Institucional",
      email: "institucional@example.com",
      phone: "",
      links: [
        initial.links[0],
        {
          enrollment: "000009",
          inep: "00000002",
          gre: otherGre.gre,
          city: otherGre.cities[0].name,
          school: otherGre.cities[0].schools[0],
          representative: representativeOptions[0],
        },
      ],
    },
  });
  expect(updated.status()).toBe(200);
  const institutional = (await updated.json()).account;
  await onboard(page.request);
  const before = await (
    await admin.get(`/api/admin/participantes?id=${id}`)
  ).json();
  for (const data of [
    {
      action: "profile",
      ...person,
      role: "admin",
      cpf: "00000000009",
      inep: "00000000",
      jobRole: "Exemplo",
      curricularComponent: "Exemplo",
    },
    { action: "confirm", ...person, privacy: true },
    {
      action: "links",
      links: [
        ...institutional.links,
        { ...person.links[0], enrollment: "000099" },
      ],
    },
    {
      action: "links",
      links: [{ ...institutional.links[0], enrollment: "000099" }],
    },
    { action: "links", links: [] },
  ]) {
    expect((await apiPost(page.request, "/api/acesso", data)).status()).toBe(
      403,
    );
  }
  expect(
    (
      await apiPost(page.request, "/api/admin/participantes", {
        action: "update",
        id,
        person,
      })
    ).status(),
  ).toBe(403);
  const after = await (
    await admin.get(`/api/admin/participantes?id=${id}`)
  ).json();
  for (const key of [
    "name",
    "cpf",
    "email",
    "phone",
    "academic",
    "nationality",
    "gender",
    "links",
    "confirmed",
  ])
    expect(after.account[key], key).toEqual(before.account[key]);
  expect(after.audit).toEqual(before.audit);
  expect(after.account.confirmed).toBe(false);
  await page.goto("/participante/perfil");
  await expect(
    page.getByRole("heading", { name: "Dados pessoais", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Dados profissionais", exact: true }),
  ).toBeVisible();
  const content = page.locator(".account-content");
  await expect(
    content.locator("input, select, textarea, form, button"),
  ).toHaveCount(0);
  await expect(content).toContainText("Participante Exemplo Institucional");
  await expect(content).toContainText("institucional@example.com");
  await expect(content).toContainText(
    "Seus dados são gerenciados pela Secretaria de Estado da Educação.",
  );
  for (const label of [
    "Telefone",
    "Nacionalidade",
    "Gênero",
    "Função",
    "Componente curricular",
  ]) {
    const rows = content.locator("dl > div").filter({
      has: page.locator("dt").filter({ hasText: new RegExp(`^${label}$`) }),
    });
    for (const row of await rows.all())
      await expect(row.locator("dd")).toHaveText("Não informado");
    expect(await rows.count(), label).toBeGreaterThan(0);
  }
  const inepRows = content.locator("dl > div").filter({ has: page.locator("dt").filter({ hasText: /^Código INEP$/ }) });
  await expect(inepRows.nth(0).locator("dd")).toHaveText("Não informado");
  await expect(inepRows.nth(1).locator("dd")).toHaveText("00000002");
  await page.screenshot({
    path: `tmp/perfil-institucional-${test.info().project.name}.png`,
    fullPage: true,
  });
  await page.goto("/participante/vinculos");
  await expect(
    content.locator("input, select, textarea, form, button"),
  ).toHaveCount(0);
  await expect(content.locator(".link-editor")).toHaveCount(2);
  await expect(content).toContainText("000001");
  await expect(content).toContainText("000009");
  await page.reload();
  await expect(content.locator(".link-editor")).toHaveCount(2);
  await page.goto("/eventos/dialogos-para-a-paz/inscricao");
  await page
    .getByRole("button", { name: "Preencher com dados de exemplo" })
    .click();
  await page
    .getByLabel("Vínculo profissional")
    .selectOption(institutional.links[1].id);
  await expect(page.getByLabel("Matrícula", { exact: false })).toHaveValue(
    "000009",
  );
  await page
    .getByLabel("Confirme o e-mail de exemplo")
    .fill("institucional@example.com");
  await page.getByLabel("Li o aviso").check();
  await page
    .getByRole("button", { name: "Confirmar inscrição demonstrativa" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Seu próximo encontro está marcado." }),
  ).toBeVisible();
  const state = await (await page.request.get("/api/portal")).json();
  const registration = state.registrations.find(
    (r: { participantId: string; eventId: string }) =>
      r.participantId === institutional.personId &&
      r.eventId === "dialogos-para-a-paz",
  );
  expect(
    state.registrations.some(
      (r: { id: string }) => r.id === "inscricao-demo-2",
    ),
  ).toBe(true);
  expect(registration.enrollment).toBe("000009");
  expect(registration.professionalLinkId).toBe(institutional.links[1].id);
  expect(registration.gre).toBe(otherGre.gre);
  await page.goto("/participante/alterar-senha");
  await page
    .getByLabel("Senha atual", { exact: true })
    .fill("Senha pessoal de teste 2026!");
  await page
    .getByLabel("Nova senha", { exact: true })
    .fill("Outra senha pessoal de teste 2026!");
  await page
    .getByLabel("Confirmar nova senha")
    .fill("Outra senha pessoal de teste 2026!");
  await page.getByRole("button", { name: "Salvar nova senha" }).click();
  await expect(page).toHaveURL(/\/participante\/perfil$/);
  const old = await apiPost(page.request, "/api/acesso", {
    action: "login",
    role: "participante",
    cpf: "00000000000",
    password: "Senha pessoal de teste 2026!",
  });
  expect(old.status()).toBe(401);
  await loginParticipant(
    page.request,
    "00000000000",
    "Outra senha pessoal de teste 2026!",
  );
  const finalDetail = await (
    await admin.get(`/api/admin/participantes?id=${id}`)
  ).json();
  expect(finalDetail.audit.map((row: { id: string }) => row.id)).toEqual(
    expect.arrayContaining(before.audit.map((row: { id: string }) => row.id)),
  );
  expect(finalDetail.account.links).toEqual(institutional.links);
});
