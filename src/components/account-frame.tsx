"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Award } from "lucide-react";
import type { AccountView } from "@/lib/account-types";
import { postJson } from "@/lib/api-client";
const participantLinks = [
  ["/participante/perfil", "Meu perfil"],
  ["/participante/inscricoes", "Minhas Inscrições"],
  ["/participante/certificados", "Meus Certificados"],
];
const adminLinks = [
  ["/admin", "Eventos e inscrições"],
  ["/admin/participantes", "Gestão de participantes"],
  ["/admin/importar", "Importar base"],
  ["/admin/alterar-senha", "Alterar senha"],
];
export function AccountFrame({
  account,
  title,
  children,
}: {
  account: AccountView;
  title: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [error, setError] = useState("");
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const check = async () => {
      try {
        const response = await fetch("/api/acesso", { cache: "no-store" });
        if (!response.ok) return;
        const { account: current } = await response.json();
        const login = account.role === "admin" ? "/admin/entrar" : "/entrar";
        if (!current || current.id !== account.id) {
          window.location.replace(login);
          return;
        }
        const password =
          current.role === "admin"
            ? "/admin/alterar-senha"
            : "/participante/alterar-senha";
        if (current.mustChange && pathname !== password)
          window.location.replace(password);
      } catch {
        /* O servidor continua validando toda operação; não reutiliza sessões localmente. */
      }
    };
    const timer = setInterval(() => {
      void check();
    }, 15000);
    window.addEventListener("focus", check);
    window.addEventListener("pageshow", check);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", check);
      window.removeEventListener("pageshow", check);
    };
  }, [account.id, account.role, pathname]);
  async function logout() {
    setLeaving(true);
    try {
      await postJson("/api/acesso", { action: "logout" });
      window.location.assign(
        account.role === "admin" ? "/admin/entrar" : "/entrar",
      );
    } catch {
      setError("Não foi possível encerrar a sessão. Tente novamente.");
      setLeaving(false);
    }
  }
  const pending = account.mustChange;
  return (
    <div className="container page-content account-page">
      <div className="page-heading">
        <div className="eyebrow">
          {account.role === "admin"
            ? "PAINEL ADMINISTRATIVO"
            : "ÁREA DO PARTICIPANTE"}{" "}
          · AMBIENTE LOCAL
        </div>
        <h1>{title}</h1>
        <p>{account.name} · dados fictícios para desenvolvimento.</p>
      </div>
      <div className="account-layout">
        <aside className="account-menu">
          <strong>
            {account.role === "admin" ? "Administração" : "Minha área"}
          </strong>
          <nav
            aria-label={
              account.role === "admin"
                ? "Menu administrativo"
                : "Menu do participante"
            }
          >
            {!pending &&
              (account.role === "admin" ? adminLinks : participantLinks).map(
                ([href, label]) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                  >
                    {href === "/participante/certificados" && (
                      <Award
                        size={18}
                        aria-hidden="true"
                        className="account-link-icon"
                      />
                    )}
                    {label}
                  </Link>
                ),
              )}
          </nav>
          {account.role === "participante" && !pending && (
            <div className="account-actions">
              <Link
                className="text-link"
                href="/participante/alterar-senha"
                aria-current={
                  pathname === "/participante/alterar-senha"
                    ? "page"
                    : undefined
                }
              >
                Alterar senha
              </Link>
            </div>
          )}
          <button className="text-link" disabled={leaving} onClick={logout}>
            {leaving ? "Saindo…" : "Sair"}
          </button>
          {error && <p role="alert">{error}</p>}
        </aside>
        <div className="account-content">{children}</div>
      </div>
    </div>
  );
}
