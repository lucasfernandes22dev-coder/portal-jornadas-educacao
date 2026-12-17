import { ArrowDown } from "lucide-react";
import { JourneyBrand } from "@/components/journey-brand";
import { ThemeSeal } from "@/components/theme-seal";
import type { FormationId } from "@/data/formations";
import type { JornadasContent } from "@/lib/jornadas-content";
import styles from "./jornadas-institutional.module.css";

export function JornadaHero({
  content,
  target,
  themes,
}: {
  content: JornadasContent["hero"];
  /** Id da seção das jornadas, destino do botão. */
  target: string;
  /** Jornadas representadas por seus selos. */
  themes: FormationId[];
}) {
  return (
    <section className="container" aria-labelledby="abertura-titulo">
      <div className={styles.hero}>
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="abertura-titulo">
            <span>{content.titleLead}</span> {content.titleEmphasis}
          </h2>
          <p className="lead">{content.text}</p>
          <div className="button-row">
            <a className="button" href={`#${target}`}>
              {content.action} <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        {/* Repete o título e as temáticas já escritos na página. */}
        <div className={styles.heroBrand} aria-hidden="true">
          <JourneyBrand />
          <div className={styles.heroSeals}>
            {themes.map((theme) => (
              <ThemeSeal key={theme} theme={theme} size={150} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
