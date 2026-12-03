"use client";
import { useState, type FormEvent } from "react";
import type { AccountView, AuditView } from "@/lib/account-types";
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
const auditLabels: Record<string, string> = {
  login: "Acesso realizado",
  senha_alterada: "Senha pessoal alterada",
  senha_redefinida: "Senha redefinida pela administração",
  participante_criado: "Cadastro criado",
  participante_importado: "Cadastro importado",
  participante_editado: "Cadastro atualizado",
  acesso_bloqueado: "Acesso bloqueado",
  acesso_desbloqueado: "Acesso desbloqueado",
  cadastro_conferido: "Conferência cadastral concluída",
  perfil_atualizado: "Perfil atualizado",
  vinculos_atualizados: "Vínculos atualizados",
};
const blankPerson = (): PersonInput => ({
  name: "",
  cpf: "",
  email: "",
  phone: "(00) 00000-0000",
  academic: academicOptions[0],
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
      if (!account) setPassword(data.accounts[0].password);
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
        Somente pessoas fictícias: nome com “Exemplo” ou “Fictício”, CPF
        iniciado por 000 e e-mail @example.com.
      </p>
      {password ? (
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
              Nome fictício *
              <input
                required
                value={value.name}
                maxLength={160}
                onChange={(e) => field("name", e.target.value)}
              />
            </label>
            <label>
              CPF fictício *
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
              E-mail de exemplo *
              <input
                required
                type="email"
                value={value.email}
                maxLength={160}
                onChange={(e) => field("email", e.target.value)}
              />
            </label>
            <label>
              Telefone ilustrativo
              <input
                value={value.phone}
                maxLength={24}
                onChange={(e) => field("phone", e.target.value)}
              />
            </label>
            <label>
              Formação acadêmica
              <select
                value={value.academic}
                onChange={(e) => field("academic", e.target.value)}
              >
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
export function ParticipantManager({ initial }: { initial: AccountView[] }) {
  const [accounts, setAccounts] = useState(initial);
  const [search, setSearch] = useState("");
  const [gre, setGre] = useState("");
  const [school, setSchool] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState<AccountView | null>(null);
  const [history, setHistory] = useState<AuditView[]>([]);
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
      setHistory(d.audit);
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
        setHistory(d.audit);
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
          setHistory(fresh.audit);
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
          ? a.status === "ativo" && (a.mustChange || !a.confirmed)
          : a.status === status)),
  );
  const schools = institutions
    .filter((g) => !gre || g.gre === gre)
    .flatMap((g) => g.cities.flatMap((c) => c.schools));
  return (
    <>
      <div className="section-heading">
        <h2>Profissionais cadastrados</h2>
        <button
          className="button"
          onClick={() => {
            setCreating(true);
            setSelected(null);
            setEditing(false);
          }}
        >
          Novo participante
        </button>
      </div>
      <div className="filter-grid account-filters">
        <label>
          Buscar por nome, CPF ou matrícula
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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
            }}
          >
            <option value="">Todas</option>
            {institutions.map((g) => (
              <option key={g.gre}>{g.gre}</option>
            ))}
          </select>
        </label>
        <label>
          Escola
          <select value={school} onChange={(e) => setSchool(e.target.value)}>
            <option value="">Todas</option>
            {schools.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Situação da conta
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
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
      {creating && (
        <PersonEditor
          key="new"
          account={null}
          onSave={reload}
          onClose={() => setCreating(false)}
        />
      )}
      {editing && selected && (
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
              {filtered.map((a) => (
                <tr key={a.id}>
                  <td>
                    {a.name}
                    <br />
                    {a.cpf}
                  </td>
                  <td>{a.links.map((l) => l.enrollment).join(", ")}</td>
                  <td>
                    {a.status === "bloqueado"
                      ? "Bloqueada"
                      : a.mustChange
                        ? "Troca de senha pendente"
                        : !a.confirmed
                          ? "Conferência pendente"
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
            <dd>{selected.email}</dd>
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
                {l.enrollment} · {l.gre} · {l.city} · {l.school}
              </li>
            ))}
          </ul>
          <div className="button-row">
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
          </div>
          {confirm && (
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
          <h3>Histórico de alterações</h3>
          {history.length ? (
            <ul className="audit-list">
              {history.map((h) => (
                <li key={h.id}>
                  <strong>
                    {auditLabels[h.action] || "Operação registrada"}
                  </strong>{" "}
                  ·{" "}
                  {new Date(h.createdAt).toLocaleString("pt-BR", {
                    timeZone: "America/Fortaleza",
                  })}
                  <br />
                  <span className="small">
                    Responsável:{" "}
                    {h.actor === selected.id
                      ? selected.name
                      : h.actor === "sistema"
                        ? "Sistema"
                        : "Administração local"}
                    . {h.details}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p>Nenhuma alteração registrada.</p>
          )}
        </section>
      )}
    </>
  );
}
