"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, FlaskConical } from "lucide-react";
import { academicOptions } from "@/data/demo";
import { eventStatus, registrationError } from "@/lib/domain";
import type { AccountView } from "@/lib/account-types";
import type { Registration } from "@/lib/types";
import { usePortal } from "./portal-provider";
import { Breadcrumb, EmptyState, PageHeading } from "./ui";
export function RegistrationForm({
  eventId,
  account,
}: {
  eventId: string;
  account: AccountView;
}) {
  const profile = {
    ...account,
    id: account.personId,
    enrollment: account.links[0]?.enrollment || "",
  };
  const { state, dispatch } = usePortal();
  const event = state.events.find((e) => e.id === eventId);
  const [professionalLinkId, setProfessionalLinkId] = useState(
    account.links[0]?.id || "",
  );
  const selectedLink = account.links.find(
    (link) => link.id === professionalLinkId,
  );
  const [academic, setAcademic] = useState("");
  const [emailConfirmation, setEmailConfirmation] = useState("");
  const [nationality, setNationality] = useState("");
  const [gender, setGender] = useState("");
  const [activityIds, setActivityIds] = useState<string[]>([]);
  const [aware, setAware] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);
  if (!event)
    return (
      <div className="container page-content">
        <EmptyState title="Evento não encontrado">
          <Link href="/eventos">Voltar à agenda.</Link>
        </EmptyState>
      </div>
    );
  const registered = state.registrations.some(
    (r) =>
      r.eventId === eventId &&
      r.participantId === profile.id &&
      r.status === "inscrito",
  );
  if (success)
    return (
      <div className="container page-content">
        <div className="success-card">
          <CheckCircle2 size={54} />
          <div className="eyebrow">SIMULAÇÃO CONCLUÍDA</div>
          <h1>Seu próximo encontro está marcado.</h1>
          <p>
            Inscrição fictícia em <strong>{event.title}</strong>.
          </p>
          <p>
            Nenhum e-mail foi enviado. A inscrição foi salva na base local e
            pode ser acompanhada na sua área.
          </p>
          <Link href="/participante/inscricoes" className="button">
            Ver minhas inscrições
          </Link>
        </div>
      </div>
    );
  if (
    registered ||
    eventStatus(event, state.registrations) !== "Inscrições abertas"
  )
    return (
      <div className="container page-content">
        <EmptyState
          title={
            registered
              ? "Você já está nesta jornada."
              : "Inscrição indisponível"
          }
        >
          {registered
            ? "O participante de exemplo já possui uma inscrição ativa."
            : eventStatus(event, state.registrations)}{" "}
          <Link href="/participante/inscricoes">Ver área do participante</Link> ou{" "}
          <Link href="/eventos">explorar a agenda.</Link>
        </EmptyState>
      </div>
    );
  function fill() {
    setAcademic(academicOptions[0]);
    setEmailConfirmation(profile.email);
    setNationality("Brasileira (exemplo)");
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (emailConfirmation !== profile.email) {
      setError(
        "A confirmação deve ser igual ao e-mail de exemplo do seu perfil.",
      );
      return;
    }
    if (!aware) {
      setError("Confirme a ciência sobre o funcionamento desta demonstração.");
      return;
    }
    const registration: Registration = {
      id: `inscricao-${crypto.randomUUID()}`,
      eventId,
      participantId: profile.id,
      activityIds,
      status: "inscrito",
      professionalLinkId,
      enrollment: selectedLink?.enrollment || "",
      gre: selectedLink?.gre || "",
      city: selectedLink?.city || "",
      school: selectedLink?.school || "",
      academic,
      representative: selectedLink?.representative || "",
      nationality,
      gender,
    };
    const message = registrationError(event, registration, state.registrations);
    if (message) {
      setError(message);
      return;
    }
    setPending(true);
    const failure = await dispatch({ type: "register", registration });
    setPending(false);
    if (failure) {
      setError(failure);
      return;
    }
    setSuccess(true);
  }
  return (
    <div className="container page-content narrow">
      <Breadcrumb current="Inscrição demonstrativa" />
      <PageHeading eyebrow="DÊ O PRÓXIMO PASSO" title="Vamos aprender juntos?">
        <p>{event.title}</p>
      </PageHeading>
      <div className="notice demo-notice">
        <FlaskConical size={22} />
        <div>
          <strong>Use somente o participante fictício.</strong>
          <p>
            Os campos pessoais estão protegidos para impedir o cadastro de
            pessoas reais. O CPF 000.000.000-00 é inválido e serve apenas como
            ilustração. Somente dados fictícios são salvos na base local.
          </p>
        </div>
      </div>
      <button
        type="button"
        className="button button-outline mb-6"
        onClick={fill}
      >
        Preencher com dados de exemplo
      </button>
      <form className="form-card" onSubmit={submit}>
        <p className="small muted">
          * Campos obrigatórios na demonstração. Nacionalidade e gênero são
          opcionais.
        </p>
        <fieldset>
          <legend>Dados do participante fictício</legend>
          <div className="form-grid">
            <label>
              Nome completo *
              <input readOnly value={profile.name} autoComplete="off" />
            </label>
            <label>
              CPF demonstrativo *
              <input
                readOnly
                value={profile.cpf}
                aria-describedby="cpf-help"
                autoComplete="off"
              />
              <span className="field-help" id="cpf-help">
                Exemplo inválido. Não informe um CPF real.
              </span>
            </label>
            <label>
              E-mail *
              <input
                type="email"
                readOnly
                value={profile.email}
                autoComplete="off"
              />
            </label>
            <label>
              Confirme o e-mail de exemplo *
              <input
                required
                type="email"
                value={emailConfirmation}
                onChange={(e) => setEmailConfirmation(e.target.value)}
                placeholder="participante@example.com"
                autoComplete="off"
              />
            </label>
            <label>
              Telefone *
              <input readOnly value={profile.phone} autoComplete="off" />
            </label>
            <label>
              Nacionalidade
              <select
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
              >
                <option value="">Não informar</option>
                <option>Brasileira (exemplo)</option>
                <option>Outra (exemplo)</option>
              </select>
            </label>
            <label>
              Gênero (opcional)
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Prefiro não informar</option>
                <option>Feminino (exemplo)</option>
                <option>Masculino (exemplo)</option>
                <option>Outra identidade (exemplo)</option>
              </select>
            </label>
          </div>
        </fieldset>
        <fieldset>
          <legend>Vínculo profissional · dados de exemplo</legend>
          <p className="small muted">
            Estas listas não representam GREs, municípios ou escolas oficiais.
            Representação escolar e formação acadêmica têm alternativas
            provisórias.
          </p>
          <div className="form-grid">
            <label>
              Formação acadêmica *
              <select
                required
                value={academic}
                onChange={(e) => setAcademic(e.target.value)}
              >
                <option value="">Selecione</option>
                {academicOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label>
              Vínculo profissional cadastrado *
              <select
                required
                value={professionalLinkId}
                onChange={(e) => setProfessionalLinkId(e.target.value)}
              >
                <option value="">Selecione seu vínculo</option>
                {account.links.map((link) => (
                  <option key={link.id} value={link.id}>
                    {link.enrollment} · {link.school}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Matrícula *
              <input readOnly value={selectedLink?.enrollment || ""} />
            </label>
            <label>
              GRE do vínculo
              <input readOnly value={selectedLink?.gre || ""} />
            </label>
            <label>
              Município do vínculo
              <input readOnly value={selectedLink?.city || ""} />
            </label>
            <label>
              Escola do vínculo
              <input readOnly value={selectedLink?.school || ""} />
            </label>
            <label>
              Representante escolar
              <input readOnly value={selectedLink?.representative || ""} />
            </label>
            <p className="small muted">
              <Link className="text-link" href="/participante/vinculos">
                Conferir meus vínculos profissionais
              </Link>
            </p>
          </div>
        </fieldset>
        <fieldset>
          <legend>
            {event.activities.length
              ? "Oficinas opcionais"
              : "Evento sem atividades internas"}
          </legend>
          {event.activities.length ? (
            event.activities.map((a) => {
              const remaining =
                a.capacity -
                state.registrations.filter(
                  (r) =>
                    r.eventId === eventId &&
                    r.status === "inscrito" &&
                    r.activityIds.includes(a.id),
                ).length;
              return (
                <label key={a.id} className="checkbox-row activity-card">
                  <input
                    type="checkbox"
                    disabled={remaining <= 0}
                    checked={activityIds.includes(a.id)}
                    onChange={(e) =>
                      setActivityIds(
                        e.target.checked
                          ? [...activityIds, a.id]
                          : activityIds.filter((id) => id !== a.id),
                      )
                    }
                  />
                  <span>
                    <strong>{a.title}</strong>
                    <span className="field-help">
                      {a.time} · {a.speaker} · {remaining} vagas
                    </span>
                  </span>
                </label>
              );
            })
          ) : (
            <p className="muted">
              Sua inscrição será feita diretamente no encontro, sem selecionar
              oficinas.
            </p>
          )}
        </fieldset>
        <div className="notice">
          <strong>Ciência sobre a demonstração</strong>
          <p>
            As informações são fictícias e são salvas na base local deste
            computador. O aviso de privacidade e a base
            legal da versão real ainda serão validados pela SEE-PB. Esta ciência
            não representa consentimento genérico.
          </p>
        </div>
        <label className="checkbox-row">
          <input
            type="checkbox"
            required
            checked={aware}
            onChange={(e) => setAware(e.target.checked)}
          />
          <span>
            Li o aviso e compreendo que esta é uma inscrição fictícia. *
          </span>
        </label>
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        <div className="button-row">
          <button type="submit" className="button" disabled={pending}>
            {pending ? "Confirmando…" : "Confirmar inscrição demonstrativa"}
          </button>
          <Link href={`/eventos/${eventId}`} className="text-link">
            Voltar ao evento
          </Link>
        </div>
      </form>
    </div>
  );
}
