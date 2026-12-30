import dynamic from "next/dynamic";
import { useState } from "react";
import { galleryEditions, type Edition } from "@/lib/formation-content";
import type { Heading } from "@/lib/jornadas-content";
import { Section } from "../jornadas/section";
import { YearTabs, yearTabId } from "./year-tabs";

/** O código do carrossel só é recebido quando há fotografias. */
const TrajectoryCarousel = dynamic(() =>
  import("../jornadas/trajectory-carousel").then((module) => module.TrajectoryCarousel),
);

/**
 * Fotos por ano, começando pelo mais recente com fotografias. Só as do ano escolhido vão para o
 * carrossel. Oculta sem fotografias; com um só ano, dispensa os botões.
 */
export function EditionGallery({ heading, editions }: { heading: Heading; editions: Edition[] }) {
  const available = galleryEditions(editions);
  const [year, setYear] = useState(available[0]?.year);
  const selected = available.find((edition) => edition.year === year);
  if (!selected) return null;
  const several = available.length > 1;
  return (
    <Section id="galeria" heading={heading} tone="soft">
      {several && (
        <YearTabs
          years={available.map((edition) => edition.year)}
          selected={selected.year}
          onSelect={setYear}
          label="Ano das fotos"
          prefix="fotos"
          panelId="fotos-do-ano"
        />
      )}
      <div
        id="fotos-do-ano"
        {...(several && {
          role: "tabpanel",
          "aria-labelledby": yearTabId("fotos", selected.year),
        })}
      >
        {/* A chave recomeça o carrossel na primeira foto ao trocar de ano. */}
        <TrajectoryCarousel
          key={selected.year}
          photos={selected.photos}
          label={`Fotos da edição de ${selected.year}`}
        />
      </div>
    </Section>
  );
}
