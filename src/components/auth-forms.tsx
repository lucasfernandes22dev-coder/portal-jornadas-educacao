"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import type { AccountView, Role } from "@/lib/account-types";
import { postJson } from "@/lib/api-client";
import { withReturnPath } from "@/lib/return-path";
export function LoginForm({
  role,
  returnPath,
}: {
  role: Role;
  returnPath?: string;
}) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const data = await postJson("/api/acesso", {
        action: "login",
        role,
        cpf: form.get("cpf"),
        password: form.get("password"),
      });
      // A troca obrigatória de senha vem antes e leva o mesmo destino adiante.
      window.location.assign(
        data.account.mustChange
          ? withReturnPath(data.next, returnPath)
          : returnPath || data.next,
      );
    } catch (e) {
      setError((e as Error).message);
      setPending(false);
    }
  }
  return (
    <div className="container page-content">
      <div className="auth-card">
        <div className="eyebrow">PORTAL DAS JORNADAS · ACESSO LOCAL</div>
        <h1>
          {role === "admin"
            ? "Entrar na administração"
            : "Entrar como participante"}
        </h1>
        {returnPath && (
          <p className="notice">
            Entre para continuar sua inscrição. Você voltará ao evento
            selecionado.
          </p>
        )}
        <p>Use somente as contas fictícias. Nenhum e-mail será enviado.</p>
        <form onSubmit={submit}>
          <label>
            CPF de exemplo
            <input
              name="cpf"
              inputMode="numeric"
              maxLength={14}
              required
              autoComplete="username"
            />
          </label>
          <label>
            Senha
            <input
              name="password"
              type="password"
              required
              maxLength={128}
              autoComplete="current-password"
            />
          </label>
          {error && (
            <p role="alert" className="error-message">
              {error}
            </p>
          )}
          <button className="button" disabled={pending}>
            {pending ? "Entrando…" : "Entrar"}
          </button>
        </form>
        <details className="demo-credentials">
          <summary>Contas para testar neste computador</summary>
          {role === "admin" ? (
            <p>
              CPF: <code>99999999999</code>
              <br />
              Senha inicial: <code>AdminLocal@2026!</code>
            </p>
          ) : (
            <p>
              CPF: <code>00000000000</code>
              <br />
              Senha temporária inicial: <code>Participante@2026!</code>
              <br />
              Após alterá-la, use a nova senha. Para redefinir, use a
              administração local.
            </p>
          )}
        </details>
        <p>
          <Link
            className="text-link"
            href={role === "admin" ? "/entrar" : "/admin/entrar"}
          >
            {role === "admin"
              ? "Acesso do participante"
              : "Acesso administrativo"}
          </Link>
        </p>
        <p className="small muted">
          Base local de desenvolvimento. Contas iniciais públicas de exemplo não
          devem ser usadas em produção.
        </p>
      </div>
    </div>
  );
}
export function PasswordForm({
  account,
  returnPath,
}: {
  account: AccountView;
  returnPath?: string;
}) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const result = await postJson("/api/acesso", {
        action: "password",
        current: form.get("current") || "",
        password: form.get("password"),
        confirmation: form.get("confirmation"),
      });
      window.location.assign(returnPath || result.next);
    } catch (e) {
      setError((e as Error).message);
      setPending(false);
    }
  }
  return (
    <div className="form-card">
      <h2>{account.mustChange ? "Crie sua senha pessoal" : "Alterar senha"}</h2>
      <p>
        {account.mustChange
          ? "Sua senha é temporária. Conclua esta etapa antes de acessar sua área."
          : "As demais sessões serão encerradas após a troca."}
      </p>
      <p>
        Use uma senha diferente da atual, com 15 a 128 caracteres. Espaços são
        permitidos.
      </p>
      <form onSubmit={submit}>
        {!account.mustChange && (
          <label>
            Senha atual
            <input
              name="current"
              type="password"
              required
              autoComplete="current-password"
              maxLength={128}
            />
          </label>
        )}
        <label>
          Nova senha
          <input
            name="password"
            type="password"
            required
            minLength={15}
            maxLength={128}
            autoComplete="new-password"
          />
        </label>
        <label>
          Confirmar nova senha
          <input
            name="confirmation"
            type="password"
            required
            minLength={15}
            maxLength={128}
            autoComplete="new-password"
          />
        </label>
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        <button className="button" disabled={pending}>
          {pending ? "Salvando…" : "Salvar nova senha"}
        </button>
      </form>
    </div>
  );
}
