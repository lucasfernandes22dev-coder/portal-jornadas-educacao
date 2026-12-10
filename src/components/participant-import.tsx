"use client";
import { useState, type FormEvent } from "react";
import { postJson } from "@/lib/api-client";
import {
  importCategoryLabels,
  type ImportPreview,
} from "@/lib/import-contract";

type Credential = { id: string; name: string; cpf: string; password: string };
export function ParticipantImport() {
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [page, setPage] = useState(0);
  async function inspect(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPreview(null);
    setCredentials([]);
    setConfirmed(false);
    setResult("");
    setPage(0);
    setPending(true);
    try {
      const response = await fetch("/api/admin/participantes", {
        method: "POST",
        body: new FormData(event.currentTarget),
      });
      const value = await response.json();
      if (!response.ok) throw new Error(value.error);
      setPreview(value);
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setPending(false);
    }
  }
  async function commit() {
    if (!preview || !confirmed) return;
    setPending(true);
    setError("");
    try {
      const value = await postJson("/api/admin/participantes", {
        action: "import",
        token: preview.token,
        confirmed: true,
      });
      setCredentials(value.accounts);
      setResult(
        `${value.newAccounts} conta(s) criada(s) e ${value.linksAdded} vínculo(s) adicionado(s) a contas existentes.`,
      );
      setPreview(null);
      setConfirmed(false);
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setPending(false);
    }
  }
  const summaries = preview
    ? [
        ["Total de linhas recebidas", preview.totalRows],
        ["Novos cadastros válidos", preview.counts.novo],
        ["Registros existentes", preview.counts.existente],
        ["Possíveis novos vínculos", preview.counts.vinculo],
        ["Duplicidades", preview.counts.duplicado],
        ["Registros com inconsistências", preview.counts.inconsistente],
      ]
    : [];
  return (
    <div className="form-card">
      <div className="section-heading">
        <h2>Importar base institucional</h2>
        <a
          className="button button-outline"
          href="/api/admin/importacao/modelo"
          download
        >
          Baixar modelo de importação
        </a>
      </div>
      <p>
        CSV UTF-8 ou Excel .xlsx, até 5 MB e 10.000 linhas. Até 1.000 novas
        contas por confirmação. No Excel, utilize a aba Participantes e mantenha
        CPF, INEP e matrícula como texto.
      </p>
      <p>
        Obrigatórios: nome completo, CPF, e-mail e código INEP. Os demais campos
        são opcionais. Nesta etapa, use somente dados sintéticos.
      </p>
      <p>
        Repita o CPF para informar vínculos diferentes da mesma pessoa. Contas
        existentes não são sobrescritas. Uma nova prévia substitui a anterior
        desta conta e expira em 15 minutos.
      </p>
      <form onSubmit={inspect}>
        <label>
          Base Excel ou CSV
          <input
            type="file"
            name="file"
            accept=".csv,.xlsx"
            required
            onChange={() => {
              setPreview(null);
              setCredentials([]);
              setError("");
              setConfirmed(false);
              setResult("");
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
      {preview && (
        <section aria-label="Prévia da importação">
          <h3>Prévia da importação</h3>
          <div className="account-summary">
            {summaries.map(([label, count]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{count}</strong>
              </div>
            ))}
          </div>
          <p>{preview.notice}</p>
          {!!preview.issues.length && (
            <>
              <h3>Inconsistências e duplicidades</h3>
              <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabela de inconsistências">
                <table>
                  <thead>
                    <tr>
                      <th>Linha</th>
                      <th>Motivo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preview.issues.slice(0, 100).map((issue, index) => (
                      <tr key={index}>
                        <td>{issue.line}</td>
                        <td>{issue.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {preview.issues.length > 100 && (
                <p>
                  Exibindo as primeiras 100 ocorrências. O relatório contém
                  todas as inconsistências e duplicidades.
                </p>
              )}
              <a
                className="button button-outline"
                download
                href={`/api/admin/importacao/relatorio?token=${encodeURIComponent(preview.token)}`}
              >
                Baixar relatório de inconsistências
              </a>
            </>
          )}
          <h3>Linhas recebidas</h3>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabela de linhas recebidas">
            <table>
              <thead>
                <tr>
                  <th>Linha</th>
                  <th>Participante</th>
                  <th>CPF</th>
                  <th>Situação</th>
                  <th>Observação</th>
                </tr>
              </thead>
              <tbody>
                {preview.rows.slice(page * 50, page * 50 + 50).map((row) => (
                  <tr key={row.line}>
                    <td>{row.line}</td>
                    <td>{row.name || "Não informado"}</td>
                    <td>{row.cpf || "Não informado"}</td>
                    <td>{importCategoryLabels[row.category]}</td>
                    <td>{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="button-row">
            <button
              className="text-link"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Página anterior
            </button>
            <span>
              Página {page + 1} de{" "}
              {Math.max(1, Math.ceil(preview.rows.length / 50))}
            </span>
            <button
              className="text-link"
              disabled={(page + 1) * 50 >= preview.rows.length}
              onClick={() => setPage(page + 1)}
            >
              Próxima página
            </button>
          </div>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(event) => setConfirmed(event.target.checked)}
            />
            <span>
              Conferi a prévia e confirmo a importação dos registros válidos,
              sem sobrescrever contas existentes.
            </span>
          </label>
          <button
            className="button"
            disabled={!confirmed || pending || !preview.canImport}
            onClick={() => void commit()}
          >
            Confirmar importação local
          </button>
        </section>
      )}
      {result && (
        <section role="status">
          <h3>Importação concluída</h3>
          <p>{result}</p>
          {!!credentials.length && (
            <>
              <p>
                Senhas temporárias exibidas uma única vez. Guarde-as com
                segurança; não há envio de e-mail.
              </p>
              <div className="table-wrap" tabIndex={0} role="region" aria-label="Contas criadas e senhas temporárias">
                <table>
                  <thead>
                    <tr>
                      <th>Participante</th>
                      <th>CPF</th>
                      <th>Senha temporária</th>
                    </tr>
                  </thead>
                  <tbody>
                    {credentials.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.cpf}</td>
                        <td>
                          <code>{item.password}</code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
