"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { CollaboratorView } from "@/lib/account-types";
import { roleLabels } from "@/lib/permissions";
import { postJson } from "@/lib/api-client";
import { usePortal } from "./portal-provider";

function CollaboratorEditor({
  value,
  pending,
  onClose,
  onSave,
}: {
  value: CollaboratorView | null;
  pending: boolean;
  onClose: () => void;
  onSave: (data: Record<string, FormDataEntryValue>) => Promise<void>;
}) {
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSave(Object.fromEntries(new FormData(event.currentTarget)));
  }
  return (
    <section className="form-card" aria-label="Editor de colaborador">
      <div className="flex-between">
        <h2>{value ? "Editar colaborador" : "Cadastrar colaborador"}</h2>
        <button className="text-link" disabled={pending} onClick={onClose}>
          Fechar cadastro
        </button>
      </div>
      <p>
        Obrigatórios: nome completo, CPF, e-mail e perfil. Os demais campos são
        opcionais. Use somente dados sintéticos nesta etapa.
      </p>
      {!value && (
        <p className="small muted">
          Se o CPF já for de participante, será reutilizada a credencial, sem
          alterar seu cadastro institucional. O novo acesso exigirá troca de
          senha.
        </p>
      )}
      <form onSubmit={submit}>
        <div className="form-grid">
          <label>
            Nome completo *
            <input
              name="name"
              defaultValue={value?.name || ""}
              required
              maxLength={160}
            />
          </label>
          <label>
            CPF *
            <input
              name="cpf"
              defaultValue={value?.cpf || ""}
              required
              maxLength={14}
              readOnly={!!value}
              inputMode="numeric"
            />
          </label>
          <label>
            E-mail *
            <input
              name="email"
              type="email"
              defaultValue={value?.email || ""}
              required
              maxLength={160}
            />
          </label>
          <label>
            Perfil de acesso *
            <select
              name="role"
              defaultValue={value?.role || "supervisor"}
              required
            >
              <option value="supervisor">Supervisor</option>
              <option value="admin">Administrador</option>
            </select>
          </label>
          <label>
            Telefone
            <input
              name="phone"
              defaultValue={value?.phone || ""}
              maxLength={40}
            />
          </label>
          <label>
            Setor
            <input
              name="sector"
              defaultValue={value?.sector || ""}
              maxLength={160}
            />
          </label>
          <label>
            Função na equipe
            <input
              name="teamFunction"
              defaultValue={value?.teamFunction || ""}
              maxLength={160}
            />
          </label>
        </div>
        <button className="button" disabled={pending}>
          {pending ? "Salvando…" : "Salvar colaborador"}
        </button>
      </form>
    </section>
  );
}
export function CollaboratorManager({
  initial,
  actorId,
}: {
  initial: CollaboratorView[];
  actorId: string;
}) {
  const [collaborators, setCollaborators] = useState(initial);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<CollaboratorView | null>(null);
  const [editor, setEditor] = useState<CollaboratorView | "new" | null>(null);
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [password, setPassword] = useState("");
  const { refresh, clearAccount } = usePortal();
  const router = useRouter();
  async function mutate(action: string, data: Record<string, unknown> = {}) {
    setPending(true);
    setError("");
    setNotice("");
    setPassword("");
    try {
      const result = await postJson("/api/admin/colaboradores", {
        action,
        ...data,
      });
      if (result.actorSessionRevoked) {
        clearAccount();
        router.replace("/admin/entrar");
        router.refresh();
        return;
      }
      const response = await fetch("/api/admin/colaboradores", {
        cache: "no-store",
      });
      const updated = await response.json();
      if (!response.ok) throw new Error(updated.error);
      setCollaborators(updated.collaborators);
      setSelected(result.collaborator);
      setEditor(null);
      setConfirm("");
      setPassword(result.password || "");
      setNotice(result.message);
      await refresh();
      router.refresh();
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setPending(false);
    }
  }
  function choose(value: CollaboratorView) {
    setSelected(value);
    setEditor(null);
    setConfirm("");
    setError("");
    setNotice("");
    setPassword("");
  }
  const query = search.trim().toLocaleLowerCase("pt-BR"),
    digits = search.replace(/\D/g, "");
  const filtered = collaborators.filter(
    (value) =>
      (!query ||
        value.name.toLocaleLowerCase("pt-BR").includes(query) ||
        value.email.toLocaleLowerCase("pt-BR").includes(query) ||
        (!!digits && value.cpf.includes(digits))) &&
      (!role || value.role === role) &&
      (!status || value.status === status),
  );
  const currentPage = Math.min(
    page,
    Math.max(0, Math.ceil(filtered.length / 50) - 1),
  );
  return (
    <>
      <div className="account-summary" aria-label="Resumo de colaboradores">
        <div>
          <span>Total de colaboradores</span>
          <strong>{collaborators.length}</strong>
        </div>
        <div>
          <span>Administradores</span>
          <strong>
            {collaborators.filter((value) => value.role === "admin").length}
          </strong>
        </div>
        <div>
          <span>Supervisores</span>
          <strong>
            {
              collaborators.filter((value) => value.role === "supervisor")
                .length
            }
          </strong>
        </div>
      </div>
      <div className="section-heading">
        <h2>Colaboradores cadastrados</h2>
        <button
          className="button"
          disabled={pending}
          onClick={() => {
            setEditor("new");
            setSelected(null);
            setError("");
            setNotice("");
            setPassword("");
          }}
        >
          Novo colaborador
        </button>
      </div>
      <div className="filter-grid account-filters">
        <label>
          Buscar por nome, CPF ou e-mail
          <input
            value={search}
            maxLength={160}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
          />
        </label>
        <label>
          Filtrar por perfil
          <select
            value={role}
            onChange={(event) => {
              setRole(event.target.value);
              setPage(0);
            }}
          >
            <option value="">Todos</option>
            <option value="admin">Administrador</option>
            <option value="supervisor">Supervisor</option>
          </select>
        </label>
        <label>
          Filtrar por situação
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(0);
            }}
          >
            <option value="">Todas</option>
            <option value="ativo">Ativas</option>
            <option value="bloqueado">Inativas</option>
          </select>
        </label>
      </div>
      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}
      {notice && (
        <div className="notice" role="status">
          <p>{notice}</p>
          {password && (
            <p>
              Senha temporária — copie agora: <code>{password}</code>
            </p>
          )}
        </div>
      )}
      {editor && (
        <CollaboratorEditor
          key={editor === "new" ? "new" : editor.id}
          value={editor === "new" ? null : editor}
          pending={pending}
          onClose={() => setEditor(null)}
          onSave={(data) =>
            mutate(editor === "new" ? "create" : "update", {
              id: editor === "new" ? undefined : editor.id,
              collaborator: data,
            })
          }
        />
      )}
      {!filtered.length ? (
        <p className="notice">
          Nenhum colaborador encontrado para estes filtros.
        </p>
      ) : (
        <div
          className="table-wrap"
          tabIndex={0}
          role="region"
          aria-label="Lista de colaboradores"
        >
          <table>
            <caption className="sr-only">Colaboradores da equipe</caption>
            <thead>
              <tr>
                <th>Nome completo</th>
                <th>CPF</th>
                <th>E-mail</th>
                <th>Perfil de acesso</th>
                <th>Situação</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered
                .slice(currentPage * 50, currentPage * 50 + 50)
                .map((value) => (
                  <tr key={value.id}>
                    <td>{value.name}</td>
                    <td>{value.cpf}</td>
                    <td>{value.email}</td>
                    <td>{roleLabels[value.role]}</td>
                    <td>{value.status === "ativo" ? "Ativa" : "Inativa"}</td>
                    <td>
                      <button
                        className="text-link"
                        disabled={pending}
                        onClick={() => choose(value)}
                      >
                        Consultar {value.name}
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
      {filtered.length > 50 && (
        <div className="button-row" aria-label="Paginação de colaboradores">
          <button
            className="text-link"
            disabled={!currentPage}
            onClick={() => setPage(currentPage - 1)}
          >
            Página anterior
          </button>
          <span>
            Página {currentPage + 1} de {Math.ceil(filtered.length / 50)}
          </span>
          <button
            className="text-link"
            disabled={(currentPage + 1) * 50 >= filtered.length}
            onClick={() => setPage(currentPage + 1)}
          >
            Próxima página
          </button>
        </div>
      )}
      {selected && !editor && (
        <section
          className="form-card account-detail"
          aria-label="Dados do colaborador"
        >
          <h2>{selected.name}</h2>
          <dl className="account-definition">
            {[
              ["CPF", selected.cpf],
              ["E-mail", selected.email],
              ["Telefone", selected.phone],
              ["Setor", selected.sector],
              ["Função na equipe", selected.teamFunction],
              ["Perfil", roleLabels[selected.role]],
              ["Situação", selected.status === "ativo" ? "Ativa" : "Inativa"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value || "Não informado"}</dd>
              </div>
            ))}
          </dl>
          <div className="button-row">
            <button
              className="button button-outline"
              disabled={pending}
              onClick={() => {
                setEditor(selected);
                setError("");
                setPassword("");
                setNotice("");
              }}
            >
              Editar colaborador
            </button>
            {selected.id !== actorId && (
              <button
                className="button button-outline"
                disabled={pending}
                onClick={() => {
                  setConfirm("reset");
                  setPassword("");
                }}
              >
                Redefinir senha
              </button>
            )}
            <button
              className="button button-outline"
              disabled={pending}
              onClick={() =>
                setConfirm(
                  selected.status === "ativo" ? "deactivate" : "activate",
                )
              }
            >
              {selected.status === "ativo"
                ? "Desativar conta"
                : "Reativar conta"}
            </button>
          </div>
          {confirm && (
            <div className="notice">
              <p>
                {confirm === "reset"
                  ? "Será gerada uma nova senha temporária. A senha anterior não pode ser consultada. Todas as sessões desta credencial serão encerradas."
                  : "A alteração afeta o acesso de colaborador e encerra as sessões existentes. O último administrador ativo está protegido."}
              </p>
              <div className="button-row">
                <button
                  className="button button-danger"
                  disabled={pending}
                  onClick={() => void mutate(confirm, { id: selected.id })}
                >
                  Confirmar{" "}
                  {confirm === "reset"
                    ? "redefinição"
                    : confirm === "deactivate"
                      ? "desativação"
                      : "reativação"}
                </button>
                <button
                  className="text-link"
                  disabled={pending}
                  onClick={() => setConfirm("")}
                >
                  Manter situação atual
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </>
  );
}
