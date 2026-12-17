/**
 * Destino após o login. Só aceita páginas de evento deste portal: qualquer outro valor é
 * descartado, para que o parâmetro não sirva de redirecionamento aberto.
 */
export function safeReturnPath(value: unknown) {
  return typeof value === "string" &&
    /^\/eventos\/[A-Za-z0-9_-]{1,100}(\/inscricao)?$/.test(value)
    ? value
    : undefined;
}
/** Página operacional do evento, passando antes pelo acesso do participante quando necessário. */
export function registrationHref(
  eventId: string,
  account: { role: string; mustChange: boolean } | null,
) {
  const path = `/eventos/${eventId}`;
  if (!account) return withReturnPath("/entrar", path);
  return account.role === "participante" && account.mustChange
    ? withReturnPath("/participante/alterar-senha", path)
    : path;
}
export function withReturnPath(path: string, returnPath: unknown) {
  const next = safeReturnPath(returnPath);
  return next ? `${path}?proximo=${encodeURIComponent(next)}` : path;
}
