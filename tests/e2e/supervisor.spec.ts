import { test, expect, loginAdmin, onboard, apiPost, origin } from "./fixtures";
import type { APIRequestContext } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const identity = {
  name: "Supervisora Sintética Operacional",
  cpf: "00000000211",
  email: "supervisora@example.com",
  role: "supervisor",
};
const personal = "Senha operacional sintética 2026!";
async function create(request: APIRequestContext, data: object = identity) {
  const response = await apiPost(request, "/api/admin/colaboradores", {
    action: "create",
    collaborator: data,
  });
  expect(response.status()).toBe(200);
  return response.json();
}
async function staffLogin(
  request: APIRequestContext,
  cpf: string,
  password: string,
) {
  const response = await apiPost(request, "/api/acesso", {
    action: "login",
    role: "admin",
    cpf,
    password,
  });
  expect(response.status()).toBe(200);
  return response.json();
}
async function staffOnboard(
  request: APIRequestContext,
  cpf: string,
  password: string,
  nextPassword = personal,
) {
  await staffLogin(request, cpf, password);
  const response = await apiPost(request, "/api/acesso", {
    action: "password",
    password: nextPassword,
    confirmation: nextPassword,
  });
  expect(response.status()).toBe(200);
  expect((await response.json()).next).toBe("/admin/participantes");
}

test("administrador cadastra colaborador pela interface, filtra e consulta sem campos escolares ou logs", async ({
  page,
}, info) => {
  await loginAdmin(page.request);
  await page.goto("/admin/colaboradores");
  const summary = page.getByLabel("Resumo de colaboradores");
  await expect(summary).toContainText("Total de colaboradores");
  await expect(summary.locator("strong")).toHaveText(["1", "1", "0"]);
  await page
    .getByRole("button", { name: "Novo colaborador", exact: true })
    .click();
  const editor = page.getByRole("region", { name: "Editor de colaborador" });
  await editor
    .getByLabel("Nome completo *", { exact: true })
    .fill(identity.name);
  await editor.getByLabel("CPF *", { exact: true }).fill(identity.cpf);
  await editor.getByLabel("E-mail *", { exact: true }).fill(identity.email);
  await expect(editor.locator("[required]")).toHaveCount(4);
  await expect(editor).not.toContainText("Código INEP");
  await editor.getByLabel("Telefone", { exact: true }).fill("(00) 00000-0000");
  await editor.getByLabel("Setor", { exact: true }).fill("Setor Sintético");
  await editor
    .getByLabel("Função na equipe", { exact: true })
    .fill("Apoio Sintético");
  await editor
    .getByRole("button", { name: "Salvar colaborador", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Colaborador criado");
  expect(
    (await page.getByRole("status").locator("code").textContent())!.length,
  ).toBeGreaterThan(15);
  await expect(summary.locator("strong")).toHaveText(["2", "1", "1"]);
  await page.getByLabel("Buscar por nome, CPF ou e-mail").fill(identity.email);
  await page
    .getByRole("combobox", { name: "Filtrar por perfil", exact: true })
    .selectOption("supervisor");
  await page
    .getByRole("combobox", { name: "Filtrar por situação", exact: true })
    .selectOption("ativo");
  await page
    .getByRole("button", { name: `Consultar ${identity.name}`, exact: true })
    .click();
  const detail = page.getByRole("region", { name: "Dados do colaborador" });
  await expect(detail).toContainText("Apoio Sintético");
  await expect(detail).not.toContainText("Último acesso");
  await expect(
    page.getByRole("heading", { name: /Histórico|Logs/ }),
  ).toHaveCount(0);
  await page
    .getByLabel("Buscar por nome, CPF ou e-mail")
    .fill("inexistente@example.com");
  await expect(
    page.getByText("Nenhum colaborador encontrado para estes filtros.", {
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Buscar por nome, CPF ou e-mail").fill("");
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
    path: `tmp/v13-colaboradores-${info.project.name}.png`,
    fullPage: true,
  });
  const participants = (
    await (await page.request.get("/api/admin/participantes")).json()
  ).accounts;
  expect(participants).toHaveLength(2);
  expect(
    participants.some((p: { cpf: string }) => p.cpf === identity.cpf),
  ).toBe(false);
});

test("supervisor conclui senha inicial, consulta participantes e usa menu próprio com bloqueios nas APIs", async ({
  page,
  request: admin,
}, info) => {
  await loginAdmin(admin);
  const result = await create(admin);
  await page.goto("/admin/entrar");
  await page.getByLabel("CPF de exemplo").fill(identity.cpf);
  await page.getByLabel("Senha", { exact: true }).fill(result.password);
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/alterar-senha$/);
  await expect(
    page.locator(".site-header").getByRole("button", { name: /^Perfil/ }),
  ).toHaveCount(0);
  expect((await page.request.get("/api/admin/participantes")).status()).toBe(
    403,
  );
  await page.getByLabel("Nova senha", { exact: true }).fill(personal);
  await page.getByLabel("Confirmar nova senha").fill(personal);
  await page
    .getByRole("button", { name: "Salvar nova senha", exact: true })
    .click();
  await expect(page).toHaveURL(/\/admin\/participantes$/);
  const header = page.locator(".site-header"),
    trigger = header.getByRole("button", {
      name: /Perfil de Supervisora Operacional Supervisor/,
    });
  await trigger.press("ArrowDown");
  const menu = header.getByRole("navigation", {
    name: "Menu do perfil",
    exact: true,
  });
  await expect(menu.getByRole("link")).toHaveText([
    "Gestão de Formações",
    "Gestão de Participantes",
    "Alterar senha",
  ]);
  await expect(
    header.getByText("Supervisor", { exact: true }).last(),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(
    page
      .getByRole("navigation", { name: "Menu administrativo", exact: true })
      .getByRole("link"),
  ).toHaveText(["Gestão de Formações", "Gestão de participantes", "Alterar senha"]);
  await expect(
    page.getByRole("button", { name: "Novo participante", exact: true }),
  ).toHaveCount(0);
  await page
    .getByRole("button", { name: "Ver Participante Exemplo", exact: true })
    .click();
  const detail = page.getByRole("region", { name: "Cadastro individual" });
  await expect(detail).toContainText("participante@example.com");
  await expect(detail.getByRole("button")).toHaveCount(0);
  expect(
    (
      await (
        await page.request.get(
          "/api/admin/participantes?id=conta-participante-demo",
        )
      ).json()
    ).audit,
  ).toBeUndefined();
  for (const action of [
    "create",
    "update",
    "reset",
    "block",
    "unblock",
    "import",
  ])
    expect(
      (
        await apiPost(page.request, "/api/admin/participantes", {
          action,
          id: "conta-participante-demo",
          role: "admin",
          confirmed: true,
        })
      ).status(),
    ).toBe(403);
  for (const route of [
    "/api/admin/colaboradores",
    "/api/admin/importacao/modelo",
    "/api/admin/importacao/relatorio?token=teste",
  ])
    expect((await page.request.get(route)).status()).toBe(403);
  for (const action of ["create", "update", "deactivate", "activate", "reset"])
    expect(
      (
        await apiPost(page.request, "/api/admin/colaboradores", {
          action,
          id: "conta-admin-demo",
          collaborator: { role: "admin" },
        })
      ).status(),
    ).toBe(403);
  const importing = await page.request.post("/api/admin/participantes", {
    headers: { Origin: origin },
    multipart: {
      file: {
        name: "teste.csv",
        mimeType: "text/csv",
        buffer: Buffer.from("nome;cpf\nSintético;123"),
      },
    },
  });
  expect(importing.status()).toBe(403);
  await page.goto("/admin/colaboradores");
  await expect(page).toHaveURL(/\/admin\/participantes$/);
  await page.goto("/admin/importar");
  await expect(page).toHaveURL(/\/admin\/entrar$/);
  await page.goto("/admin/eventos");
  await expect(
    page.getByRole("button", { name: "Novo evento", exact: true }),
  ).toHaveCount(1);
  await expect(
    page.getByRole("button", { name: "Restaurar demonstração", exact: true }),
  ).toHaveCount(0);
  const state = await (await page.request.get("/api/portal?detalhes=1")).json(),
    event = state.events[0];
  expect(
    (
      await apiPost(page.request, "/api/portal", {
        type: "save-event",
        event: { ...event, title: "Evento Sintético Operacional" },
      })
    ).status(),
  ).toBe(200);
  expect(
    (
      await apiPost(page.request, "/api/portal", {
        type: "save-event",
        event: { ...event, id: "novo-supervisor" },
      })
    ).status(),
  ).toBe(200);
  expect((await (await page.request.get("/api/admin/jornadas?id=novo-supervisor")).json()).event.journey.publication).toBe("draft");
  expect(
    (await apiPost(page.request, "/api/portal", { type: "reset" })).status(),
  ).toBe(403);
  const active = state.registrations.find(
    (r: { status: string }) => r.status === "inscrito",
  );
  expect(
    (
      await apiPost(page.request, "/api/portal", {
        type: "cancel",
        id: active.id,
      })
    ).status(),
  ).toBe(200);
  await page.goto("/admin/participantes");
  await expect(
    page.getByRole("link", { name: "Eventos e inscrições", exact: true }),
  ).toHaveCount(0);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.screenshot({
    path: `tmp/v13-supervisor-${info.project.name}.png`,
    fullPage: true,
  });
  await page.goto("/eventos");
  await expect(trigger).toBeVisible();
  expect(
    (await (await page.request.get("/api/acesso?role=admin")).json()).account
      .role,
  ).toBe("supervisor");
  await trigger.click();
  await menu.getByRole("button", { name: "Sair", exact: true }).click();
  await expect(page).toHaveURL(origin + "/");
});

test("administrador altera papel, desativa, reativa e redefine senha com revogação imediata", async ({
  page,
  browser,
}) => {
  await loginAdmin(page.request);
  const created = await create(page.request);
  const user = await browser.newContext({ baseURL: origin });
  await staffOnboard(user.request, identity.cpf, created.password);
  await page.goto("/admin/colaboradores");
  await page
    .getByRole("button", { name: `Consultar ${identity.name}`, exact: true })
    .click();
  await page
    .getByRole("button", { name: "Editar colaborador", exact: true })
    .click();
  const editor = page.getByRole("region", { name: "Editor de colaborador" });
  await editor
    .getByRole("combobox", { name: "Perfil de acesso *", exact: true })
    .selectOption("admin");
  await editor.getByLabel("Setor", { exact: true }).fill("Equipe Sintética");
  await editor
    .getByRole("button", { name: "Salvar colaborador", exact: true })
    .click();
  await expect(
    page.getByRole("region", { name: "Dados do colaborador" }),
  ).toContainText("Equipe Sintética");
  expect(
    (await (await user.request.get("/api/acesso")).json()).account,
  ).toBeNull();
  expect(
    (await staffLogin(user.request, identity.cpf, personal)).account.role,
  ).toBe("admin");
  await page
    .getByRole("button", { name: "Desativar conta", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirmar desativação", exact: true })
    .click();
  await expect(
    page.getByRole("region", { name: "Dados do colaborador" }),
  ).toContainText("Inativa");
  expect(
    (await (await user.request.get("/api/acesso")).json()).account,
  ).toBeNull();
  expect(
    (
      await apiPost(user.request, "/api/acesso", {
        action: "login",
        role: "admin",
        cpf: identity.cpf,
        password: personal,
      })
    ).status(),
  ).toBe(401);
  await page
    .getByRole("button", { name: "Reativar conta", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirmar reativação", exact: true })
    .click();
  await expect(
    page.getByRole("region", { name: "Dados do colaborador" }),
  ).toContainText("Ativa");
  expect(
    (await (await user.request.get("/api/acesso")).json()).account,
  ).toBeNull();
  await staffLogin(user.request, identity.cpf, personal);
  await page
    .getByRole("button", { name: "Redefinir senha", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirmar redefinição", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Senha temporária");
  const temporary = (await page
    .getByRole("status")
    .locator("code")
    .textContent())!;
  expect(
    (await (await user.request.get("/api/acesso")).json()).account,
  ).toBeNull();
  expect((await staffLogin(user.request, identity.cpf, temporary)).next).toBe(
    "/admin/alterar-senha",
  );
  const payload = await (
    await page.request.get(
      `/api/admin/colaboradores?id=${created.collaborator.id}`,
    )
  ).json();
  expect(JSON.stringify(payload)).not.toContain(temporary);
  expect(payload.audit).toBeUndefined();
  expect(payload.collaborator.hash).toBeUndefined();
  await user.close();
});

test("último administrador protegido na interface e API; participante não acessa colaboradores", async ({
  page,
  request: participant,
}) => {
  await loginAdmin(page.request);
  await page.goto("/admin/colaboradores");
  await page
    .getByRole("button", {
      name: "Consultar Administrador Exemplo",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("button", { name: "Redefinir senha", exact: true }),
  ).toHaveCount(0);
  await page
    .getByRole("button", { name: "Desativar conta", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirmar desativação", exact: true })
    .click();
  await expect(page.locator(".account-content").getByRole("alert")).toContainText(
    "último administrador ativo",
  );
  await page
    .getByRole("button", { name: "Editar colaborador", exact: true })
    .click();
  await page
    .getByRole("combobox", { name: "Perfil de acesso *", exact: true })
    .selectOption("supervisor");
  await page
    .getByRole("button", { name: "Salvar colaborador", exact: true })
    .click();
  await expect(page.locator(".account-content").getByRole("alert")).toContainText(
    "último administrador ativo",
  );
  expect(
    (await (await page.request.get("/api/acesso")).json()).account.role,
  ).toBe("admin");
  await onboard(participant);
  expect((await participant.get("/api/admin/colaboradores")).status()).toBe(
    403,
  );
  expect(
    (
      await apiPost(participant, "/api/admin/colaboradores", {
        action: "create",
        collaborator: { ...identity, role: "admin" },
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await apiPost(participant, "/api/acesso", {
        action: "profile",
        role: "admin",
      })
    ).status(),
  ).toBe(403);
  expect(
    (await (await participant.get("/api/acesso")).json()).account.role,
  ).toBe("participante");
  await create(page.request, { ...identity, cpf: "00000000213", email: "segundo-admin@example.com", role: "admin" });
  await page.getByRole("button", { name: "Salvar colaborador", exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/entrar$/);
  expect((await (await page.request.get("/api/acesso")).json()).account).toBeNull();
  expect((await staffLogin(page.request, "99999999999", "AdminLocal@2026!")).account.role).toBe("supervisor");
  await page.goto("/admin/participantes");
  await expect(page.getByRole("navigation", { name: "Menu administrativo", exact: true }).getByRole("link")).toHaveText(["Gestão de Formações", "Gestão de participantes", "Alterar senha"]);
});

test("CPF participante recebe acesso de supervisor com a mesma credencial e contatos independentes", async ({
  page,
  request: admin,
}) => {
  await loginAdmin(admin);
  await onboard(page.request);
  const initial = (await (await page.request.get("/api/acesso")).json())
    .account;
  const created = await create(admin, {
    ...identity,
    cpf: initial.cpf,
    name: "Supervisora Sintética Separada",
  });
  expect(created.password).toBeUndefined();
  expect(created.collaborator.id).toBe(initial.id);
  expect(
    (await (await page.request.get("/api/acesso")).json()).account,
  ).toBeNull();
  const institutional = (
    await (await admin.get(`/api/admin/participantes?id=${initial.id}`)).json()
  ).account;
  expect(institutional.name).toBe(initial.name);
  expect(institutional.email).toBe(initial.email);
  expect(institutional.links).toEqual(initial.links);
  const old = "Senha pessoal de teste 2026!",
    shared = "Outra senha sintética compartilhada 2026!";
  await staffOnboard(page.request, initial.cpf, old, shared);
  expect(
    (await (await page.request.get("/api/acesso")).json()).account.name,
  ).toBe("Supervisora Sintética Separada");
  const login = await apiPost(page.request, "/api/acesso", {
    action: "login",
    role: "participante",
    cpf: initial.cpf,
    password: shared,
  });
  expect(login.status()).toBe(200);
  await page.goto("/participante/perfil");
  await expect(page.locator(".account-content")).toContainText(initial.email);
  expect((await page.request.get("/api/admin/participantes")).status()).toBe(
    403,
  );
  expect(
    (await (await admin.get("/api/admin/participantes")).json()).accounts,
  ).toHaveLength(2);
  const deactivated = await apiPost(admin, "/api/admin/colaboradores", {
    action: "deactivate",
    id: initial.id,
  });
  expect(deactivated.status()).toBe(200);
  expect(
    (await (await page.request.get("/api/acesso")).json()).account,
  ).toBeNull();
  expect(
    (
      await apiPost(page.request, "/api/acesso", {
        action: "login",
        role: "admin",
        cpf: initial.cpf,
        password: shared,
      })
    ).status(),
  ).toBe(401);
  expect(
    (
      await apiPost(page.request, "/api/acesso", {
        action: "login",
        role: "participante",
        cpf: initial.cpf,
        password: shared,
      })
    ).status(),
  ).toBe(200);
});

test("colaborador vira participante somente por cadastro manual explícito; importação não concede acesso administrativo", async ({
  page,
  request: user,
}) => {
  await loginAdmin(page.request);
  const created = await create(page.request);
  const csv = `Nome completo;CPF;E-mail;Código INEP;role\n${identity.name};${identity.cpf};${identity.email};00000001;admin`;
  const preview = await page.request.post("/api/admin/participantes", {
    headers: { Origin: origin },
    multipart: {
      file: {
        name: "sintetico.csv",
        mimeType: "text/csv",
        buffer: Buffer.from(csv),
      },
    },
  });
  const inspected = await preview.json();
  expect(inspected.canImport).toBe(false);
  expect(inspected.counts.inconsistente).toBe(1);
  expect(
    (await (await page.request.get("/api/admin/participantes")).json())
      .accounts,
  ).toHaveLength(2);
  const added = await apiPost(page.request, "/api/admin/participantes", {
    action: "create",
    person: {
      name: "Participante Sintético Separado",
      cpf: identity.cpf,
      email: "institucional@example.com",
      links: [{ inep: "00000001" }],
    },
  });
  expect(added.status()).toBe(200);
  const result = await added.json();
  expect(result.reusedCredential).toBe(true);
  expect(result.accounts[0].id).toBe(created.collaborator.id);
  expect(result.accounts[0].password).toBe("");
  await onboard(user, identity.cpf, created.password);
  expect((await (await user.get("/api/acesso")).json()).account.email).toBe(
    "institucional@example.com",
  );
  expect(
    (await staffLogin(user, identity.cpf, "Senha pessoal de teste 2026!"))
      .account.email,
  ).toBe(identity.email);
  const second = csv
    .replaceAll(identity.cpf, "00000000212")
    .replaceAll(identity.email, "segundo@example.com");
  const next = await page.request.post("/api/admin/participantes", {
    headers: { Origin: origin },
    multipart: {
      file: {
        name: "sintetico.csv",
        mimeType: "text/csv",
        buffer: Buffer.from(second),
      },
    },
  });
  const nextPreview = await next.json();
  expect(nextPreview.counts.novo).toBe(1);
  const committed = await apiPost(page.request, "/api/admin/participantes", {
    action: "import",
    token: nextPreview.token,
    confirmed: true,
  });
  expect(committed.status()).toBe(200);
  const credential = (await committed.json()).accounts[0];
  expect(
    (
      await apiPost(user, "/api/acesso", {
        action: "login",
        role: "admin",
        cpf: credential.cpf,
        password: credential.password,
      })
    ).status(),
  ).toBe(401);
  expect(
    (await (await page.request.get("/api/admin/colaboradores")).json())
      .collaborators,
  ).toHaveLength(2);
});
