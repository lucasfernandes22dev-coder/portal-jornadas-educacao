import { trajetoriaFotos } from "@/data/institutional/jornada-galeria";
import type { JornadasContent } from "@/lib/jornadas-content";
import { EvaluationResults } from "./evaluation-results";
import { FormationPillars } from "./formation-pillars";
import { FormationShowcase } from "./formation-showcase";
import { InstitutionalCommitment } from "./institutional-commitment";
import { LazyJourneyGallery } from "./journey-gallery-lazy";
import { JourneyIndicators } from "./journey-indicators";
import { JourneyTimeline } from "./journey-timeline";
import { ProjectOverview } from "./project-overview";
import { ReachMap } from "./reach-map";
import { SupportDesk } from "./support-desk";
import { SupportMaterials } from "./support-materials";

/**
 * Seções institucionais das Jornadas Formativas na página inicial, abaixo da abertura. As sem
 * conteúdo oficial não são geradas. As Temáticas Transversais ficam em Como Funciona.
 */
export function JornadasInstitutional({
  content,
}: {
  content: JornadasContent;
}) {
  return (
    <>
      <ProjectOverview content={content.overview} flow={content.flow} />
      <FormationShowcase content={content.formations} themes={content.themes.items} />
      <FormationPillars content={content.pillars} />
      <JourneyIndicators content={content.indicators} />
      <JourneyTimeline content={content.timeline} photos={trajetoriaFotos} />
      <InstitutionalCommitment content={content.commitment} />
      <ReachMap content={content.reach} />
      <EvaluationResults content={content.evaluations} />
      {content.gallery.photos.length > 0 && (
        <LazyJourneyGallery content={content.gallery} />
      )}
      <SupportMaterials content={content.materials} />
      <SupportDesk content={content.support} />
    </>
  );
}
