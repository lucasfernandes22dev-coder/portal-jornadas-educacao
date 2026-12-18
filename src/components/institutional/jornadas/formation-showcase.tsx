import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JourneyArtwork } from "@/components/journey-artwork";
import { ThemeSymbol } from "@/components/theme-symbol";
import { formationOf } from "@/data/formations";
import type { JornadasContent } from "@/lib/jornadas-content";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

/** Âncora de cada formação nas Temáticas Transversais de Como Funciona. */
export const themeAnchor = (formationId: string) => `jornada-${formationId}`;

/**
 * As quatro formações na página inicial: arte, símbolo, nome e cor de cada jornada, com
 * "Detalhes" levando ao cartão da formação em Como Funciona.
 */
export function FormationShowcase({
  content,
  themes,
}: {
  content: JornadasContent["formations"];
  themes: JornadasContent["themes"]["items"];
}) {
  const items = themes.filter(({ formationId }) => !formationOf(formationId).provisional);
  if (!items.length) return null;
  return (
    <Section id="formacoes" heading={content} tone="soft">
      <ul className={styles.showcase}>
        {items.map(({ formationId, text }) => {
          const { title } = formationOf(formationId);
          return (
            <li key={formationId} className={`theme-${formationId}`}>
              <div className={styles.showcaseArt}>
                <JourneyArtwork
                  theme={formationId}
                  sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 1100px) 45vw, 290px"
                />
                <span className={styles.showcaseIcon}>
                  <ThemeSymbol theme={formationId} size={28} />
                </span>
              </div>
              <div className={styles.showcaseBody}>
                <h3 className={styles.display}>{title}</h3>
                <p>{text}</p>
                <Link
                  className="button"
                  href={`/como-funciona?aba=jornadas#${themeAnchor(formationId)}`}
                >
                  <span>
                    {content.action}
                    <span className="sr-only">: {title}</span>
                  </span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
