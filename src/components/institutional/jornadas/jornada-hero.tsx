import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JourneyBrand } from "@/components/journey-brand";
import { ThemeSeal } from "@/components/theme-seal";
import type { FormationId } from "@/data/formations";
import type { JornadasContent } from "@/lib/jornadas-content";
import styles from "./jornadas-institutional.module.css";

/** Abertura da página inicial quando não há inscrições abertas. */
export function JornadaHero({
  content,
  href,
  themes,
}: {
  content: JornadasContent["hero"];
  /** Destino do botão. */
  href: string;
  /** Jornadas representadas por seus selos. */
  themes: FormationId[];
}) {
  return (
    <section className={styles.opening} aria-labelledby="abertura-titulo">
      <div className={`container ${styles.hero}`}>
        <div>
          <h1 id="abertura-titulo">{content.title}</h1>
          <p className="lead">{content.text}</p>
          <div className="button-row">
            <Link className="button" href={href}>
              {content.action} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={styles.heroBrand}>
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
