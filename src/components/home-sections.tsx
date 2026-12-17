"use client";
import Link from "next/link";
import { BookOpen, Layers3 } from "lucide-react";
import { InstitutionalSections } from "@/components/institutional-sections";
import { publicFormations } from "@/data/formations";
import { homeContent } from "@/data/institutional";
import { filledSections } from "@/lib/institutional";
import { usePortal } from "@/components/portal-provider";
export function HomeSections() {
  const { state } = usePortal();
  return (
    <>
      <section className="container section" id="jornadas">
        <div className="section-heading">
          <div>
            <div className="eyebrow">JORNADAS FORMATIVAS</div>
            <h2>
              Uma escola melhor começa
              <br />
              com novos olhares.
            </h2>
          </div>
          <Link className="text-link" href="/como-funciona">
            Como funcionam as formações
          </Link>
        </div>
        {filledSections(homeContent).length ? (
          <InstitutionalSections
            content={homeContent}
            heading="h3"
            idPrefix="jornadas-"
          />
        ) : (
          <p className="notice">
            A apresentação geral, os objetivos, o histórico e os resultados das
            Jornadas Formativas serão publicados aqui pela equipe responsável.
          </p>
        )}
      </section>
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
      <section className="container future-grid">
        <article className="info-card">
          <BookOpen />
          <h3>Materiais para seguir aprendendo</h3>
          <p>
            Este espaço receberá materiais aprovados em uma etapa futura. Ainda
            não há arquivos disponíveis.
          </p>
          <span className="status">Espaço reservado</span>
        </article>
        <article className="info-card">
          <Layers3 />
          <h3>Memórias das jornadas</h3>
          <p>
            O histórico institucional e a galeria serão construídos em uma
            próxima etapa. Consulte o evento anterior fictício na agenda.
          </p>
          <Link className="text-link" href="/eventos?periodo=anteriores">
            Ver exemplo de evento anterior
          </Link>
        </article>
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
