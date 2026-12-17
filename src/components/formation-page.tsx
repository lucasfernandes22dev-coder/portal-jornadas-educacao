"use client";
import Image from "next/image";
import { categoryOf, type Formation } from "@/data/formations";
import { openEvents } from "@/lib/highlights";
import { filledSections, type InstitutionalContent } from "@/lib/institutional";
import { EventCard } from "./event-card";
import { FormationBar } from "./formation-bar";
import { InstitutionalSections } from "./institutional-sections";
import { JourneyArtwork } from "./journey-artwork";
import { JourneyPattern } from "./journey-pattern";
import { usePortal } from "./portal-provider";
import { ThemeSeal } from "./theme-seal";
import { Breadcrumb } from "./ui";

/** Página institucional permanente; independe de haver evento ou inscrição aberta. */
export function FormationPage({
  formation,
  content,
}: {
  formation: Formation;
  content: InstitutionalContent;
}) {
  const { state } = usePortal();
  const open = openEvents(state.events, state.registrations).filter(
    (event) => event.themeId === formation.id,
  );
  const category = categoryOf(formation.id);
  const filled = filledSections(content);
  return (
    <div className={`formation-page theme-${formation.id}`}>
      <FormationBar
        formation={formation}
        sections={[
          { id: "apresentacao", label: "Apresentação" },
          ...filled,
          { id: "inscricoes", label: "Inscrições" },
        ]}
        open={open}
      />
      <div className="container page-content">
        <Breadcrumb
          parent={{
            href: `/como-funciona?aba=${category.id}`,
            label: "Como Funciona",
          }}
          current={formation.title}
        />
        <section id="apresentacao" className="content-section">
          <div className="detail-banner">
            <JourneyPattern theme={formation.id} />
            <div className="detail-copy">
              <p className="eyebrow">{category.title}</p>
              <h1>{formation.title}</h1>
            </div>
            <ThemeSeal theme={formation.id} size={154} />
          </div>
          {content.banner && (
            <Image
              className="formation-banner"
              src={content.banner.src}
              alt={content.banner.alt}
              width={content.banner.width}
              height={content.banner.height}
              sizes="(max-width:1300px) 100vw, 1200px"
            />
          )}
          <div
            className={`formation-intro${formation.provisional ? "" : " formation-intro-art"}`}
          >
            <div>
              {formation.description && (
                <p className="lead">{formation.description}</p>
              )}
              {!filled.length && (
                <p className="notice">
                  Os conteúdos institucionais desta formação ainda serão
                  publicados pela equipe responsável.
                </p>
              )}
            </div>
            {!formation.provisional && (
              <JourneyArtwork
                eager
                theme={formation.id}
                alt={`Arte oficial da jornada ${formation.title}`}
                sizes="(max-width:800px) calc(100vw - 36px), 560px"
              />
            )}
          </div>
        </section>
        <InstitutionalSections content={content} />
        <section
          id="inscricoes"
          className="content-section"
          aria-labelledby="inscricoes-titulo"
        >
          <h2 id="inscricoes-titulo">Inscrições</h2>
          {open.length ? (
            <div className="event-grid">
              {open.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <p className="muted">
              Em breve. Não há edições com inscrições abertas no momento.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
