import type { AccountView, ProfessionalLink } from "@/lib/account-types";

function InformationList({
  fields,
}: {
  fields: ReadonlyArray<readonly [string, string | null | undefined]>;
}) {
  return (
    <dl className="account-definition">
      {fields.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value?.trim() || "Não informado"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function InstitutionalDataNotice() {
  return (
    <p className="small muted">
      Seus dados são gerenciados pela Secretaria de Estado da Educação. Caso
      identifique alguma divergência nas informações apresentadas, entre em
      contato com a equipe de suporte.
    </p>
  );
}

export function PrivacyNotice() {
  return (
    <section className="notice">
      <h2>Aviso de privacidade · desenvolvimento local</h2>
      <p>
        Esta base é exclusiva para dados fictícios. Dados cadastrais, vínculos,
        inscrições, acessos e operações administrativas ficam neste computador
        para testar o portal. Senhas pessoais não são exibidas ou registradas em
        logs; nenhum e-mail é enviado. A política institucional, retenção e base
        legal de uma operação real ainda dependem de validação.
      </p>
    </section>
  );
}

export function ProfessionalLinksList({
  links,
}: {
  links: ProfessionalLink[];
}) {
  if (!links.length) return <p>Não informado</p>;
  return links.map((link, index) => (
    <article className="link-editor" key={link.id}>
      <h3>Vínculo {index + 1}</h3>
      <InformationList
        fields={[
          ["Matrícula funcional", link.enrollment],
          ["GRE", link.gre],
          ["Município", link.city],
          ["Escola", link.school],
          ["Representação escolar", link.representative],
          // Estes campos ainda não existem na base local; não inferir valores.
          ["Código INEP", undefined],
          ["Função", undefined],
          ["Componente curricular", undefined],
        ]}
      />
    </article>
  ));
}

export function ParticipantProfile({ account }: { account: AccountView }) {
  return (
    <>
      <InstitutionalDataNotice />
      <section className="form-card">
        <h2>Dados pessoais</h2>
        <InformationList
          fields={[
            ["Nome completo", account.name],
            ["CPF", account.cpf],
            ["E-mail", account.email],
            ["Telefone", account.phone],
            ["Nacionalidade", account.nationality],
            ["Gênero", account.gender],
          ]}
        />
      </section>
      <section className="form-card">
        <h2>Dados profissionais</h2>
        <InformationList fields={[["Formação acadêmica", account.academic]]} />
        <ProfessionalLinksList links={account.links} />
      </section>
      <PrivacyNotice />
    </>
  );
}
