"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import type { AccountView, Role } from "@/lib/account-types";
import { postJson } from "@/lib/api-client";
import { academicOptions } from "@/data/demo";
export function LoginForm({ role }: { role: Role }) {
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
      window.location.assign(data.next);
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
export function PasswordForm({ account }: { account: AccountView }) {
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
      window.location.assign(result.next);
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
export function ProfileForm({
  account,
  confirmation = false,
}: {
  account: AccountView;
  confirmation?: boolean;
}) {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setNotice("");
    const form = new FormData(event.currentTarget);
    try {
      const result = await postJson("/api/acesso", {
        action: confirmation ? "confirm" : "profile",
        email: form.get("email"),
        phone: form.get("phone"),
        academic: form.get("academic"),
        nationality: form.get("nationality"),
        gender: form.get("gender"),
        privacy: form.get("privacy") === "on",
      });
      if (confirmation) window.location.assign(result.next);
      else setNotice("Perfil atualizado na base local.");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="form-card">
      <h2>{confirmation ? "Confira seus dados" : "Meu perfil"}</h2>
      <p>
        Identificação institucional pré-cadastrada. Nome e CPF são mantidos pela
        administração.
      </p>
      <form onSubmit={submit}>
        <div className="form-grid">
          <label>
            Nome
            <input readOnly value={account.name} />
          </label>
          <label>
            CPF fictício
            <input readOnly value={account.cpf} />
          </label>
          <label>
            E-mail de exemplo
            <input
              name="email"
              type="email"
              required
              defaultValue={account.email}
              maxLength={160}
            />
          </label>
          <label>
            Telefone ilustrativo
            <input name="phone" defaultValue={account.phone} maxLength={24} />
            <span className="field-help">Somente zeros neste ambiente.</span>
          </label>
          <label>
            Formação acadêmica
            <select name="academic" defaultValue={account.academic}>
              {academicOptions.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            Nacionalidade
            <input
              name="nationality"
              defaultValue={account.nationality}
              maxLength={160}
            />
          </label>
          <label>
            Gênero (opcional)
            <select name="gender" defaultValue={account.gender}>
              <option value="">Prefiro não informar</option>
              <option>Feminino (exemplo)</option>
              <option>Masculino (exemplo)</option>
              <option>Outra identidade (exemplo)</option>
            </select>
          </label>
        </div>
        <section className="notice">
          <h3>Aviso de privacidade · desenvolvimento local</h3>
          <p>
            Esta base é exclusiva para dados fictícios. Dados cadastrais,
            vínculos, inscrições, acessos e operações administrativas ficam
            neste computador para testar o portal. Senhas pessoais não são
            exibidas ou registradas em logs; nenhum e-mail é enviado. A política
            institucional, retenção e base legal de uma operação real ainda
            dependem de validação.
          </p>
        </section>
        {confirmation && (
          <label className="checkbox-row">
            <input type="checkbox" name="privacy" required />
            <span>
              Conferi meus dados de exemplo e li o aviso de privacidade. Esta
              ciência não substitui a definição da base legal institucional.
            </span>
          </label>
        )}
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        {notice && <p role="status">{notice}</p>}
        <button className="button" disabled={pending}>
          {pending
            ? "Salvando…"
            : confirmation
              ? "Confirmar cadastro e continuar"
              : "Salvar perfil"}
        </button>
      </form>
    </div>
  );
}
