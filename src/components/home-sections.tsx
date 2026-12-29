import { contact } from "@/data/institutional/contact";

/** Perguntas frequentes, no fim da página inicial. */
export function HomeSections() {
  return (
    <section className="container section support">
      <div>
        <div className="eyebrow">PRECISA DE AJUDA?</div>
        <h2>Um portal para explorar juntos.</h2>
        <p className="muted">
          Saiba como experimentar os fluxos desta primeira versão.
        </p>
      </div>
      <div className="faq">
        <details>
          <summary>Como simular uma inscrição?</summary>
          <p>
            Escolha um evento com inscrições abertas, abra o formulário e
            utilize o perfil fictício. A inscrição aparecerá na área do
            participante.
          </p>
        </details>
        <details>
          <summary>Os dados ficam salvos?</summary>
          <p>
            Contas, vínculos e inscrições de exemplo ficam na base local deste
            computador. A administração pode restaurar os exemplos de eventos e
            inscrições. Não há envio de e-mails ou banco externo.
          </p>
        </details>
        <details>
          <summary>Como falar com a equipe?</summary>
          <p>
            Escreva para{" "}
            <a className="text-link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            . A central de atendimento, com protocolo, chegará em breve.
          </p>
        </details>
      </div>
    </section>
  );
}
