import type { JornadasContent, Picture } from "@/lib/jornadas-content";
import { Section } from "./section";
import { TrajectoryCarousel } from "./trajectory-carousel";

/**
 * Nossa Trajetória: título, introdução e carrossel de fotos. A pedido do usuário (18/12/2026), os
 * anos e seus textos (`content.items`) não aparecem mais; continuam nos dados. Sem fotos, oculta.
 */
export function JourneyTimeline({
  content,
  photos = [],
}: {
  content: JornadasContent["timeline"];
  photos?: Picture[];
}) {
  if (!photos.length) return null;
  return (
    <Section id="trajetoria" heading={content} tone="purple">
      <TrajectoryCarousel photos={photos} />
    </Section>
  );
}
