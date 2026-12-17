import type { JornadasContent } from "@/lib/jornadas-content";
import { EvaluationResults } from "./evaluation-results";
import { FormationPillars } from "./formation-pillars";
import { ImplementationFlow } from "./implementation-flow";
import { InstitutionalClosing } from "./institutional-closing";
import { JornadaHero } from "./jornada-hero";
import { JourneyGallery } from "./journey-gallery";
import { JourneyIndicators } from "./journey-indicators";
import { JourneyTimeline } from "./journey-timeline";
import { ProjectOverview } from "./project-overview";
import { SupportMaterials } from "./support-materials";
import { ThematicJourneys } from "./thematic-journeys";

/** Página institucional das Jornadas Formativas; seções sem conteúdo oficial não são geradas. */
export function JornadasInstitutional({
  content,
}: {
  content: JornadasContent;
}) {
  return (
    <>
      <JornadaHero
        content={content.hero}
        target="tematicas"
        themes={content.themes.items.map((item) => item.formationId)}
      />
      <ProjectOverview content={content.overview} partners={content.partners} />
      <FormationPillars content={content.pillars} />
      <ImplementationFlow content={content.flow} />
      <JourneyIndicators content={content.indicators} />
      <JourneyTimeline content={content.timeline} />
      <ThematicJourneys id="tematicas" content={content.themes} />
      <EvaluationResults content={content.evaluations} />
      <JourneyGallery content={content.gallery} />
      <SupportMaterials content={content.materials} />
      <InstitutionalClosing content={content.closing} />
    </>
  );
}
