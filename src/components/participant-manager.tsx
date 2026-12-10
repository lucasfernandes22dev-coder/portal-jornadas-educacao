"use client";
import { useState, type FormEvent } from "react";
import type { AccountView } from "@/lib/account-types";
import { academicOptions, institutions } from "@/data/demo";
import { postJson } from "@/lib/api-client";
import { blankLink, LinksFields, type LinkInput } from "./professional-links";
type PersonInput = {
  name: string;
  cpf: string;
  email: string;
  phone: string;
  academic: string;
  nationality: string;
  gender: string;
  links: LinkInput[];
};
const blankPerson = (): PersonInput => ({
  name: "",
  cpf: "",
  email: "",
  phone: "",
  academic: "",
  nationality: "",
  gender: "",
  links: [blankLink()],
});
function PersonEditor({
  account,
  onSave,
  onClose,
}: {
  account: AccountView | null;
  onSave: () => Promise<void>;
  onClose: () => void;
}) {
  const [value, setValue] = useState<PersonInput>(account || blankPerson());
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [password, setPassword] = useState("");
  const [reusedMessage, setReusedMessage] = useState("");
  function field(key: keyof Omit<PersonInput, "links">, v: string) {
    setValue((s) => ({ ...s, [key]: v }));
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const data = await postJson("/api/admin/participantes", {
        action: account ? "update" : "create",
        id: account?.id,
        person: value,
      });
      if (!account) {
        setPassword(data.accounts[0].password);
        if (data.reusedCredential) setReusedMessage(data.message);
      }
      await onSave();
      if (account) onClose();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPending(false);
    }
  }
  return (
    <section className="form-card" aria-label="Editor de participante">
      <div className="flex-between">
        <h2>{account ? "Editar participante" : "Cadastrar participante"}</h2>
        <button className="text-link" onClick={onClose}>
          Fechar cadastro
        </button>
      </div>
      <p>
        Obrigatórios: nome completo, CPF, e-mail e código INEP. Os demais campos
        podem ficar vazios. Nesta etapa, utilize somente dados sintéticos.
      </p>
      {reusedMessage ? <div className="notice" role="status">{reusedMessage}</div> : password ? (
        <div className="notice" role="status">
          <strong>Conta criada. Anote a senha temporária agora.</strong>
          <p>
            <code>{password}</code>
          </p>
          <p>
            Ela não será exibida novamente. O primeiro acesso exigirá troca de
            senha.
          </p>
        </div>
      ) : (
        <form onSubmit={submit}>
          <div className="form-grid">
            <label>
              Nome completo *
              <input
                required
                value={value.name}
                maxLength={160}
                onChange={(e) => field("name", e.target.value)}
              />
            </label>
            <label>
              CPF *
              <input
                required
                readOnly={!!account}
                value={value.cpf}
                maxLength={14}
                onChange={(e) => field("cpf", e.target.value)}
                inputMode="numeric"
              />
            </label>
            <label>
              E-mail *
              <input
                required
                type="email"
                value={value.email}
                maxLength={160}
                onChange={(e) => field("email", e.target.value)}
              />
            </label>
            <label>
              Telefone
              <input
                value={value.phone}
                maxLength={40}
                onChange={(e) => field("phone", e.target.value)}
              />
            </label>
            <label>
              Formação acadêmica
              <select
                value={value.academic}
                onChange={(e) => field("academic", e.target.value)}
              >
                <option value="">Não informado</option>
                {value.academic && !academicOptions.includes(value.academic) && (
                  <option>{value.academic}</option>
                )}
                {academicOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label>
              Nacionalidade
              <input
                value={value.nationality}
                maxLength={160}
                onChange={(e) => field("nationality", e.target.value)}
              />
            </label>
            <label>
              Gênero (opcional)
              <input
                value={value.gender}
                maxLength={160}
                onChange={(e) => field("gender", e.target.value)}
              />
            </label>
          </div>
          <LinksFields
            links={value.links}
            onChange={(links) => setValue((v) => ({ ...v, links }))}
          />
          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}
          <button className="button" disabled={pending}>
            {pending ? "Salvando…" : "Salvar participante"}
          </button>
        </form>
      )}
    </section>
  );
}
export function ParticipantManager({ initial, readOnly = false }: { initial: AccountView[]; readOnly?: boolean }) {
  const [accounts, setAccounts] = useState(initial);
  const [search, setSearch] = useState("");
  const [gre, setGre] = useState("");
  const [school, setSchool] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<AccountView | null>(null);
  const [editing, setEditing] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [temporary, setTemporary] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState(false);
  async function reload() {
    const response = await fetch("/api/admin/participantes", {
      cache: "no-store",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    setAccounts(data.accounts);
  }
  async function detail(id: string) {
    setError("");
    setTemporary("");
    setConfirm("");
    try {
      const r = await fetch(
        `/api/admin/participantes?id=${encodeURIComponent(id)}`,
        { cache: "no-store" },
      );
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setSelected(d.account);
      setEditing(false);
      setCreating(false);
    } catch (e) {
      setError((e as Error).message);
    }
  }
  async function operate(action: string) {
    if (!selected) return;
    setPending(true);
    setError("");
    setNotice("");
    try {
      const d = await postJson("/api/admin/participantes", {
        action,
        id: selected.id,
      });
      if (action === "reset") setTemporary(d.password);
      else {
        setSelected(d.account);
      }
      setConfirm("");
      setNotice(
        action === "reset"
          ? "Senha redefinida e sessões encerradas."
          : "Situação de acesso atualizada; sessões anteriores encerradas.",
      );
      await reload();
      if (action === "reset") {
        const r = await fetch(
          `/api/admin/participantes?id=${encodeURIComponent(selected.id)}`,
          { cache: "no-store" },
        );
        if (r.ok) {
          const fresh = await r.json();
          setSelected(fresh.account);
        }
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setPending(false);
    }
  }
  const q = search.toLowerCase().trim();
  const digits = search.replace(/\D/g, "");
  const filtered = accounts.filter(
    (a) =>
      (!q ||
        a.name.toLowerCase().includes(q) ||
        (!!digits && a.cpf.includes(digits)) ||
        a.links.some((l) => l.enrollment.includes(search.trim()))) &&
      (!gre || a.links.some((l) => l.gre === gre)) &&
      (!school || a.links.some((l) => l.school === school)) &&
      (!status ||
        (status === "primeiro"
          ? a.status === "ativo" && a.mustChange
          : a.status === status)),
  );
  const schools = [...new Set([...institutions
    .filter((g) => !gre || g.gre === gre)
    .flatMap((g) => g.cities.flatMap((c) => c.schools)),
    ...accounts.flatMap((a) => a.links.filter((l) => !gre || l.gre === gre).map((l) => l.school))])].filter(Boolean);
  const gres = [...new Set([...institutions.map((g) => g.gre), ...accounts.flatMap((a) => a.links.map((l) => l.gre))])].filter(Boolean);
  const currentPage = Math.min(page, Math.max(0, Math.ceil(filtered.length / 50) - 1));
  return (
    <>
      <div className="section-heading">
        <h2>Profissionais cadastrados</h2>
        {!readOnly && <button
          className="button"
          onClick={() => {
            setCreating(true);
            setSelected(null);
            setEditing(false);
          }}
        >
          Novo participante
        </button>}
      </div>
      <div className="filter-grid account-filters">
        <label>
          Buscar por nome, CPF ou matrícula
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            maxLength={160}
          />
        </label>
        <label>
          GRE
          <select
            value={gre}
            onChange={(e) => {
              setGre(e.target.value);
              setSchool("");
              setPage(0);
            }}
          >
            <option value="">Todas</option>
            {gres.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label>
          Escola
          <select value={school} onChange={(e) => { setSchool(e.target.value); setPage(0); }}>
            <option value="">Todas</option>
            {schools.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Situação da conta
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }}>
            <option value="">Todas</option>
            <option value="ativo">Ativas</option>
            <option value="bloqueado">Bloqueadas</option>
            <option value="primeiro">Primeiro acesso pendente</option>
          </select>
        </label>
      </div>
      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}
      {notice && <p role="status">{notice}</p>}
      {readOnly && <p className="small muted">Consulta de dados institucionais. Alterações são realizadas exclusivamente por administradores.</p>}
      {!readOnly && creating && (
        <PersonEditor
          key="new"
          account={null}
          onSave={reload}
          onClose={() => setCreating(false)}
        />
      )}
      {!readOnly && editing && selected && (
        <PersonEditor
          key={selected.id}
          account={selected}
          onSave={reload}
          onClose={() => {
            setEditing(false);
            void detail(selected.id);
          }}
        />
      )}
      {!filtered.length ? (
        <p className="notice">
          Nenhum profissional encontrado para estes filtros.
        </p>
      ) : (
        <div className="table-wrap">
          <table>
            <caption className="sr-only">Profissionais fictícios</caption>
            <thead>
              <tr>
                <th>Nome e CPF</th>
                <th>Matrículas</th>
                <th>Situação</th>
                <th>Último acesso</th>
                <th>Cadastro</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(currentPage * 50, currentPage * 50 + 50).map((a) => (
                <tr key={a.id}>
                  <td>
                    {a.name}
                    <br />
                    {a.cpf}
                  </td>
                  <td>
                    {a.links
                      .map((l) => l.enrollment || "Não informado")
                      .join(", ")}
                  </td>
                  <td>
                    {a.status === "bloqueado"
                      ? "Bloqueada"
                      : a.mustChange
                        ? "Troca de senha pendente"
                        : "Ativa"}
                  </td>
                  <td>
                    {a.lastAccess
                      ? new Date(a.lastAccess).toLocaleString("pt-BR", {
                          timeZone: "America/Fortaleza",
                        })
                      : "Nunca acessou"}
                  </td>
                  <td>
                    <button className="text-link" onClick={() => detail(a.id)}>
                      Ver {a.name}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {filtered.length > 50 && (
        <div className="button-row" aria-label="Paginação dos participantes">
          <button className="text-link" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>Página anterior</button>
          <span>Página {currentPage + 1} de {Math.ceil(filtered.length / 50)}</span>
          <button className="text-link" disabled={(currentPage + 1) * 50 >= filtered.length} onClick={() => setPage(currentPage + 1)}>Próxima página</button>
        </div>
      )}
      {selected && !editing && (
        <section
          className="form-card account-detail"
          aria-label="Cadastro individual"
        >
          <h2>{selected.name}</h2>
          <dl className="account-definition">
            <dt>CPF fictício</dt>
            <dd>{selected.cpf}</dd>
            <dt>E-mail</dt>
            <dd>{selected.email || "Não informado"}</dd>
            <dt>Telefone</dt>
            <dd>{selected.phone || "Não informado"}</dd>
            <dt>Formação acadêmica</dt>
            <dd>{selected.academic || "Não informado"}</dd>
            <dt>Criação</dt>
            <dd>
              {new Date(selected.createdAt).toLocaleString("pt-BR", {
                timeZone: "America/Fortaleza",
              })}
            </dd>
            <dt>Última atualização</dt>
            <dd>
              {new Date(selected.updatedAt).toLocaleString("pt-BR", {
                timeZone: "America/Fortaleza",
              })}
            </dd>
            <dt>Última redefinição</dt>
            <dd>
              {selected.lastReset
                ? new Date(selected.lastReset).toLocaleString("pt-BR", {
                    timeZone: "America/Fortaleza",
                  })
                : "Nenhuma"}
            </dd>
          </dl>
          <ul>
            {selected.links.map((l) => (
              <li key={l.id}>
                Matrícula: {l.enrollment || "Não informado"} · INEP:{" "}
                {l.inep || "Não informado"}
                <br />
                {l.gre || "Não informado"} · {l.city || "Não informado"} ·{" "}
                {l.school || "Não informado"}
                <br />
                Função: {l.function || "Não informado"} · Componente curricular:{" "}
                {l.curricular || "Não informado"}
              </li>
            ))}
          </ul>
          {!readOnly && <div className="button-row">
            <button
              className="button button-outline"
              onClick={() => setEditing(true)}
            >
              Editar cadastro
            </button>
            <button
              className="button button-outline"
              onClick={() => {
                setConfirm("reset");
                setTemporary("");
              }}
            >
              Redefinir senha
            </button>
            <button
              className="button button-outline"
              onClick={() =>
                setConfirm(selected.status === "ativo" ? "block" : "unblock")
              }
            >
              {selected.status === "ativo"
                ? "Bloquear acesso"
                : "Desbloquear acesso"}
            </button>
          </div>}
          {!readOnly && confirm && (
            <div className="notice">
              <p>
                {confirm === "reset"
                  ? "A senha atual será invalidada e todas as sessões do participante serão encerradas."
                  : confirm === "block"
                    ? "O participante perderá o acesso e suas sessões serão encerradas."
                    : "O participante poderá entrar novamente com sua senha vigente."}
              </p>
              <button
                disabled={pending}
                className="button button-danger"
                onClick={() => operate(confirm)}
              >
                Confirmar{" "}
                {confirm === "reset"
                  ? "redefinição"
                  : confirm === "block"
                    ? "bloqueio"
                    : "desbloqueio"}
              </button>
              <button
                disabled={pending}
                className="text-link"
                onClick={() => setConfirm("")}
              >
                Manter situação atual
              </button>
            </div>
          )}
          {temporary && (
            <div className="notice" role="status">
              <p>Senha temporária — copie agora, pois não será recuperável:</p>
              <code>{temporary}</code>
            </div>
          )}
        </section>
      )}
    </>
  );
}
