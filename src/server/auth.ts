import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Role } from "@/lib/account-types";
import { ready, sessionAccount, destination, AccessError } from "./store";
import { withReturnPath } from "@/lib/return-path";
import { can, isStaffRole, type Permission } from "@/lib/permissions";
export const COOKIE = "portal_session";
export async function currentAccount(touch = true) {
  const token = (await cookies()).get(COOKIE)?.value;
  await ready();
  return sessionAccount(token, touch);
}
export async function requirePage(role: Role | "staff", onboarding = false, returnPath?: string) {
  const account = await currentAccount();
  if (!account || (role === "staff" ? !isStaffRole(account.role) : account.role !== role))
    redirect(role !== "participante" ? "/admin/entrar" : withReturnPath("/entrar", returnPath));
  if (!onboarding && account.mustChange) redirect(withReturnPath(destination(account), returnPath));
  return account;
}
export async function requirePagePermission(permission: Permission) {
  const account = await requirePage("staff");
  if (!can(account.role, permission)) redirect("/admin/participantes");
  return account;
}
export function checkOrigin(request: Request) {
  const origin = request.headers.get("origin");
  // Next pode usar um hostname interno diferente na URL do Route Handler.
  // Host é controlado pelo navegador; cabeçalhos forwarded não são confiados.
  const host = request.headers.get("host");
  const expected =
    process.env.PORTAL_ORIGIN || `${new URL(request.url).protocol}//${host}`;
  const url = new URL(expected);
  if (
    (!process.env.PORTAL_ORIGIN &&
      !["127.0.0.1", "localhost", "[::1]"].includes(url.hostname)) ||
    !origin ||
    origin !== url.origin
  )
    throw new AccessError("Origem da operação não autorizada.", 403);
}
/**
 * Endereço do cliente para limites de login. Só é usado quando um proxy confiável é
 * configurado em PORTAL_CLIENT_IP_HEADER (ex.: x-real-ip definido pelo nginx); cabeçalhos
 * enviados diretamente pelo navegador não são confiáveis. Sem configuração, retorna "".
 */
export function clientAddress(request: Request) {
  const header = process.env.PORTAL_CLIENT_IP_HEADER?.trim().toLowerCase();
  if (!header) return "";
  const value = request.headers.get(header)?.split(",")[0]?.trim() || "";
  return /^[0-9a-f.:]{3,45}$/i.test(value) ? value : "";
}
export async function jsonBody(request: Request) {
  checkOrigin(request);
  if (!request.headers.get("content-type")?.includes("application/json"))
    throw new AccessError("Formato inválido.", 415);
  if (Number(request.headers.get("content-length") || 0) > 200000)
    throw new AccessError("Requisição muito grande.", 413);
  const text = await request.text();
  if (text.length > 200000)
    throw new AccessError("Requisição muito grande.", 413);
  try {
    return JSON.parse(text);
  } catch {
    throw new AccessError("Dados inválidos.");
  }
}
export function apiError(error: unknown) {
  if (error instanceof AccessError)
    return Response.json(
      { error: error.message },
      { status: error.status, headers: { "Cache-Control": "no-store" } },
    );
  if (error && typeof error === "object" && "issues" in error)
    return Response.json(
      {
        error:
          "Confira os dados. Use somente exemplos fictícios e preencha todos os campos obrigatórios.",
      },
      { status: 400 },
    );
  return Response.json(
    { error: "Não foi possível concluir a operação. Tente novamente." },
    { status: 500 },
  );
}
export const noStore = { "Cache-Control": "no-store, private" };
export async function setSession(token: string) {
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    // HTTPS configurado exige Secure; no HTTP de loopback continua opcional.
    secure:
      process.env.PORTAL_COOKIE_SECURE === "true" ||
      !!process.env.PORTAL_ORIGIN?.startsWith("https:"),
    path: "/",
    maxAge: 28800,
  });
}
export async function clearSession() {
  (await cookies()).delete(COOKIE);
}
