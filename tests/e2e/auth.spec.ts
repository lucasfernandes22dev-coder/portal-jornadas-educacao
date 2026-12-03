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
      gre: institutions[0].gre,
      city: institutions[0].cities[0].name,
      school: institutions[0].cities[0].schools[0],
      representative: representativeOptions[0],
    },
  ],
};

test("primeiro acesso exige senha e conferência; logout invalida a sessão", async ({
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
  await expect(page).toHaveURL(/conferir-cadastro/);
  await page.goto("/participante");
  await expect(page).toHaveURL(/conferir-cadastro/);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.screenshot({
    path: `tmp/v11-conferencia-${test.info().project.name}.png`,
    fullPage: true,
  });
  await page.getByLabel("Conferi meus dados").check();
  await page
    .getByRole("button", { name: "Confirmar cadastro e continuar" })
    .click();
  await expect(page).toHaveURL(/participante$/);
  await page.getByRole("link", { name: "Meu perfil", exact: true }).click();
  await expect(page.getByLabel("CPF fictício")).toHaveValue("00000000000");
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
  await page.getByLabel("Nome fictício").fill("Profissional Exemplo C Editado");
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
  expect(bad.status()).toBe(400);
  const wb = new ExcelJS.Workbook();
  const sheet = wb.addWorksheet("Fictícios");
  sheet.addRow([
    "nome",
    "cpf",
    "email",
    "matricula",
    "gre",
    "cidade",
    "escola",
  ]);
  sheet.addRow([
    person.name,
    person.cpf,
    person.email,
    "000030",
    person.links[0].gre,
    person.links[0].city,
    person.links[0].school,
  ]);
  sheet.addRow([
    person.name,
    person.cpf,
    person.email,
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
  const { people } = await preview.json();
  expect(people).toHaveLength(1);
  expect(people[0].links).toHaveLength(2);
  expect(
    (await (await request.get("/api/admin/participantes")).json()).accounts,
  ).toHaveLength(2);
  expect(
    (
      await apiPost(request, "/api/admin/participantes", {
        action: "import",
        people,
      })
    ).status(),
  ).toBe(200);
  expect(
    (
      await apiPost(request, "/api/admin/participantes", {
        action: "import",
        people,
      })
    ).status(),
  ).toBe(400);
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

test("perfil e vínculos persistem e matrícula mantém zeros", async ({
  page,
}) => {
  await onboard(page.context().request);
  await page.goto("/participante/vinculos");
  await page.getByRole("button", { name: "Adicionar vínculo" }).click();
  await page.getByLabel("Matrícula do vínculo 2").fill("000009");
  await page.getByRole("button", { name: "Salvar vínculos" }).click();
  await expect(page.getByRole("status")).toContainText("Vínculos atualizados");
  await page.reload();
  await expect(page.getByLabel("Matrícula do vínculo 2")).toHaveValue("000009");
  await page.getByRole("link", { name: "Meu perfil", exact: true }).click();
  await page.getByLabel("E-mail de exemplo").fill("perfil@example.com");
  await page.getByRole("button", { name: "Salvar perfil" }).click();
  await expect(page.getByRole("status")).toContainText("Perfil atualizado");
  await page.reload();
  await expect(page.getByLabel("E-mail de exemplo")).toHaveValue(
    "perfil@example.com",
  );
  await loginParticipant(page.context().request);
  await page.goto("/participante");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Olá");
});
