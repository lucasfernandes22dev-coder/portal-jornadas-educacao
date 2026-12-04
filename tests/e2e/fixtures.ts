import { test as base, expect, type APIRequestContext } from "@playwright/test";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const exec = promisify(execFile);
export const origin = "http://127.0.0.1:3100";
export const test = base.extend<{ resetData: void }>({
  resetData: [
    async ({ request }, use) => {
      void request;
      await exec(
        process.execPath,
        ["--import", "tsx", "scripts/reset-test-db.ts"],
        {
          env: {
            ...process.env,
            PORTAL_TEST_MODE: "1",
            PORTAL_DB_PATH: ".local/e2e.sqlite",
          },
        },
      );
      await use();
    },
    { auto: true },
  ],
});
export { expect };
export async function seedParticipantRecords() {
  await exec(
    process.execPath,
    ["--import", "tsx", "scripts/seed-participant-records-test.ts"],
    {
      env: {
        ...process.env,
        PORTAL_TEST_MODE: "1",
        PORTAL_DB_PATH: ".local/e2e.sqlite",
      },
    },
  );
}
export function apiPost(
  request: APIRequestContext,
  url: string,
  data: unknown,
) {
  return request.post(url, { headers: { Origin: origin }, data });
}
export async function loginAdmin(request: APIRequestContext) {
  const response = await apiPost(request, "/api/acesso", {
    action: "login",
    role: "admin",
    cpf: "99999999999",
    password: "AdminLocal@2026!",
  });
  expect(response.status()).toBe(200);
}
export async function loginParticipant(
  request: APIRequestContext,
  cpf = "00000000000",
  password = "Senha pessoal de teste 2026!",
) {
  const result = await apiPost(request, "/api/acesso", {
    action: "login",
    role: "participante",
    cpf,
    password,
  });
  expect(result.status()).toBe(200);
}
export async function onboard(
  request: APIRequestContext,
  cpf = "00000000000",
  temporary = "Participante@2026!",
) {
  let response = await apiPost(request, "/api/acesso", {
    action: "login",
    role: "participante",
    cpf,
    password: temporary,
  });
  expect(response.status()).toBe(200);
  response = await apiPost(request, "/api/acesso", {
    action: "password",
    password: "Senha pessoal de teste 2026!",
    confirmation: "Senha pessoal de teste 2026!",
  });
  expect(response.status()).toBe(200);
  expect((await response.json()).next).toBe("/participante/perfil");
}
