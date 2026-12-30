"use client";
import { useState } from "react";
import { categoryOf, type Formation } from "@/data/formations";
import {
  editionEvaluations,
  editionIndicators,
  profileMaterials,
  profileSections,
  publishedEditions,
  type FormationProfile,
} from "@/lib/formation-content";
import { openEvents } from "@/lib/highlights";
import { FormationBar } from "../../formation-bar";
import { JourneyBrand } from "../../journey-brand";
import { OpenEditions } from "../../open-editions";
import { usePortal } from "../../portal-provider";
import { Breadcrumb } from "../../ui";
import { EvaluationResults } from "../jornadas/evaluation-results";
import { InstitutionalCommitment } from "../jornadas/institutional-commitment";
import { JourneyIndicators } from "../jornadas/journey-indicators";
import { Section } from "../jornadas/section";
import { SupportMaterials } from "../jornadas/support-materials";
import { EditionGallery } from "./edition-gallery";
import { EditionHistory } from "./edition-history";
import { FormationHero } from "./formation-hero";
import { PillarsDiagram } from "./pillars-diagram";
import { ObjectiveCards, PracticeCards } from "./topic-cards";
import styles from "./formation-profile.module.css";

/** Aviso no lugar do botão enquanto não há inscrições abertas. */
const SOON = "Inscrições em breve";

/**
 * Página própria de uma formação com conteúdo fornecido pela equipe. Conteúdo permanente e edições
 * vêm de `profile`; as inscrições, dos eventos da base. O ano escolhido no histórico define os
 * resultados e as avaliações; a galeria tem a própria escolha de ano.
 */
export function FormationProfilePage({
  formation,
  profile,
}: {
  formation: Formation;
  profile: FormationProfile;
}) {
  const { state } = usePortal();
  const editions = publishedEditions(profile.editions);
  const [year, setYear] = useState(editions[0]?.year);
  const edition = editions.find((item) => item.year === year);
  const open = openEvents(state.events, state.registrations).filter(
    (event) => event.themeId === formation.id,
  );
  const category = categoryOf(formation.id);
  return (
    <div className={`formation-page theme-${formation.id} ${styles.profile}`}>
      <FormationBar
        formation={formation}
        sections={profileSections(profile, edition)}
        open={open}
        soonLabel={SOON}
      />
      <div className="container">
        <Breadcrumb
          parent={{ href: `/como-funciona?aba=${category.id}`, label: "Jornadas" }}
          current={formation.title}
        />
      </div>
      <FormationHero formation={formation} tagline={profile.tagline} open={open} soonLabel={SOON} />
      <Section
        id="sobre"
        heading={profile.about}
        className={styles.about}
        headingExtra={
          <p className={styles.aboutBrand}>
            <JourneyBrand />
          </p>
        }
      >
        <div className={styles.aboutText}>
          {profile.about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Section>
      <Section id="objetivos" heading={profile.objectives} tone="soft">
        <ObjectiveCards items={profile.objectives.items} />
      </Section>
      <Section id="pilares" heading={profile.pillars}>
        <PillarsDiagram center={profile.pillars.center} items={profile.pillars.items} />
      </Section>
      <Section id="praticas" heading={profile.practices} tone="canvas">
        <PracticeCards items={profile.practices.items} />
      </Section>
      {edition && (
        <>
          <Section id="edicoes" heading={profile.history} tone="purple">
            <EditionHistory editions={editions} selected={edition} onSelect={setYear} />
          </Section>
          <JourneyIndicators
            content={{
              ...profile.results,
              items: editionIndicators(edition),
              breakdowns: edition.breakdowns ?? [],
            }}
          />
          <EvaluationResults
            content={{
              ...profile.evaluations,
              items: editionEvaluations(edition),
              testimonials: [],
            }}
          />
        </>
      )}
      <EditionGallery heading={profile.gallery} editions={profile.editions} />
      <SupportMaterials
        groupByYear
        content={{ ...profile.materials, items: profileMaterials(profile.editions) }}
      />
      <Section id="inscricoes" heading={profile.registrations} tone="canvas">
        <OpenEditions open={open} />
      </Section>
      <InstitutionalCommitment content={profile.commitment} />
    </div>
  );
}
