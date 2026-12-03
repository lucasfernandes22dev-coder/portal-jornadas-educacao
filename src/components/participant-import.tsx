"use client";
import { useState, type FormEvent } from "react";
import { postJson } from "@/lib/api-client";
type ImportPerson = {
  name: string;
  cpf: string;
  email: string;
  links: { enrollment: string; school: string }[];
};
type Credential = { id: string; name: string; cpf: string; password: string };
export function ParticipantImport() {
  const [people, setPeople] = useState<ImportPerson[]>([]);
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  async function preview(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPeople([]);
    setCredentials([]);
    setConfirmed(false);
    setPending(true);
    try {
      const r = await fetch("/api/admin/participantes", {
        method: "POST",
        body: new FormData(e.currentTarget),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setPeople(d.people);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPending(false);
    }
  }
  async function commit() {
    setPending(true);
    setError("");
    try {
      const d = await postJson("/api/admin/participantes", {
        action: "import",
        people,
      });
      setCredentials(d.accounts);
      setPeople([]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="form-card">
      <h2>Importar profissionais fictícios</h2>
      <p>
        CSV UTF-8 ou Excel .xlsx, até 500 KB e 100 linhas, no máximo 50 pessoas
        por lote. A primeira planilha é lida. Não use fórmulas nem dados reais.
      </p>
      <p>
        Colunas obrigatórias:{" "}
        <code>nome;cpf;email;matricula;gre;cidade;escola</code>. Opcionais:
        telefone, formacao, representacao, nacionalidade, genero. Nomes devem
        conter “Exemplo” ou “Fictício”; CPFs começam por 000 e e-mails usam
        @example.com.
      </p>
      <p>
        Repita CPF, nome e e-mail em outra linha para adicionar uma segunda
        matrícula à mesma pessoa. Contas já existentes não serão sobrescritas.
      </p>
      <form onSubmit={preview}>
        <label>
          Base Excel ou CSV
          <input
            type="file"
            name="file"
            accept=".csv,.xlsx"
            required
            onChange={() => {
              setPeople([]);
              setCredentials([]);
              setError("");
            }}
          />
        </label>
        <button className="button button-outline" disabled={pending}>
          {pending ? "Processando…" : "Validar e visualizar prévia"}
        </button>
      </form>
      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}
      {!!people.length && (
        <section>
          <h3>Prévia validada · {people.length} pessoas</h3>
          <ul>
            {people.map((p) => (
              <li key={p.cpf}>
                {p.name} · {p.cpf} · matrículas:{" "}
                {p.links.map((l) => l.enrollment).join(", ")}
              </li>
            ))}
          </ul>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
            />
            <span>
              Conferi a prévia e confirmo que estes são somente dados fictícios.
            </span>
          </label>
          <button
            className="button"
            disabled={!confirmed || pending}
            onClick={commit}
          >
            Confirmar importação local
          </button>
        </section>
      )}
      {!!credentials.length && (
        <section role="status">
          <h3>Importação concluída</h3>
          <p>
            Senhas temporárias exibidas uma única vez. Copie e entregue
            individualmente no teste local; não há envio de e-mail.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Participante</th>
                  <th>CPF fictício</th>
                  <th>Senha temporária</th>
                </tr>
              </thead>
              <tbody>
                {credentials.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.cpf}</td>
                    <td>
                      <code>{c.password}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
