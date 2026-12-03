"use client";
import Link from "next/link";
import { BookOpen, Layers3 } from "lucide-react";
import { ThemeCards } from "@/components/theme-cards";
import { EventCard } from "@/components/event-card";
import { usePortal } from "@/components/portal-provider";
import { DEMO_TODAY } from "@/data/demo";
export function HomeSections() {
  const { state } = usePortal();
  const events = state.events
    .filter((e) => e.date >= DEMO_TODAY)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
  return (
    <>
      <section className="container section" id="formacoes">
        <div className="section-heading">
          <div>
            <div className="eyebrow">NOSSAS FORMAÇÕES</div>
            <h2>
              Uma escola melhor começa
              <br />
              com novos olhares.
            </h2>
          </div>
          <p className="muted">
            Conheça as quatro temáticas que
            <br />
            orientam nossas jornadas formativas.
          </p>
        </div>
        <ThemeCards />
      </section>
      <section className="events-section">
        <div className="container section">
          <div className="section-heading">
            <div>
              <div className="eyebrow">AGENDA FORMATIVA · EXEMPLOS</div>
              <h2>
                Seu próximo encontro
                <br />
                com a transformação.
              </h2>
            </div>
            <Link href="/eventos" className="button button-outline">
              Ver todos os eventos
            </Link>
          </div>
          <div className="event-grid">
            {events.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
          <p className="small muted mt-5">
            Agenda fictícia para conhecer o portal. Datas, locais, equipes e
            vagas são demonstrativos.
          </p>
        </div>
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
            jornadas de formação da SEE-PB, reunindo a descoberta dos eventos e
            o acompanhamento das inscrições.
          </p>
          <Link className="text-link" href="/participante">
            Conhecer a área do participante
          </Link>
        </div>
        <div className="overview-grid">
          <div>
            <strong>04</strong>
            <span>temáticas formativas</span>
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
