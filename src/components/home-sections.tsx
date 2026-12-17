"use client";
import Link from "next/link";
import { publicFormations } from "@/data/formations";
import { usePortal } from "@/components/portal-provider";
/** Apresentação do portal, destino de "Sobre o Portal" no menu, e perguntas frequentes. */
export function HomeSections() {
  const { state } = usePortal();
  return (
    <>
      <section className="container section about-section" id="sobre">
        <div>
          <div className="eyebrow">SOBRE O PORTAL</div>
          <h2>
            Formação que conecta.
            <br />
            Educação que transforma.
          </h2>
          <p className="muted lead">
            Um espaço permanente para aproximar a comunidade escolar das
            ações de formação da SEE-PB, reunindo a descoberta dos eventos e
            o acompanhamento das inscrições.
          </p>
          <Link className="text-link" href="/participante">
            Conhecer a área do participante
          </Link>
        </div>
        <div className="overview-grid">
          <div>
            <strong>
              {publicFormations.length.toString().padStart(2, "0")}
            </strong>
            <span>formações no catálogo</span>
          </div>
          <div>
            <strong>{state.events.length.toString().padStart(2, "0")}</strong>
            <span>eventos de exemplo</span>
          </div>
          <p>
            Os números descrevem apenas este protótipo. Indicadores oficiais de
            participantes, participações e inscrições aguardam validação
            institucional.
          </p>
        </div>
      </section>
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
              Contas, vínculos e inscrições de exemplo ficam na base local
              deste computador. A administração pode restaurar os exemplos de
              eventos e inscrições. Não há envio de e-mails ou banco externo.
            </p>
          </details>
          <details>
            <summary>Como falar com a equipe?</summary>
            <p>
              O canal institucional ainda será definido. Nenhum contato real
              está disponível neste protótipo.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
