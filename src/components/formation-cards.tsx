import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formationHref, formationOf, type FormationId } from "@/data/formations";
import { themeAnchor } from "@/lib/jornadas-content";
import { FormationIcon } from "./formation-icon";
import { JourneyPattern } from "./journey-pattern";
import { ThemeSeal } from "./theme-seal";
import styles from "./formation-cards.module.css";

/**
 * Cartões das formações na página Jornadas: faixas e selo oficiais ao lado do texto. Sem
 * identidade oficial, um ícone comum em tom neutro, sem simular uma marca.
 */
export function FormationCards({ items }: { items: { formationId: FormationId; text: string }[] }) {
  return (
    <ul className={styles.cards}>
      {items.map(({ formationId, text }) => {
        const { title, provisional } = formationOf(formationId);
        const href = formationHref(formationId);
        return (
          href && (
            <li
              key={formationId}
              id={themeAnchor(formationId)}
              className={`theme-${formationId}`}
              data-formation={formationId}
            >
              <div className={styles.art} aria-hidden="true">
                <JourneyPattern theme={formationId} />
                {provisional ? (
                  <span className={styles.icon}>
                    <FormationIcon id={formationId} size={52} />
                  </span>
                ) : (
                  <ThemeSeal theme={formationId} size={156} />
                )}
              </div>
              <div className={styles.copy}>
                <h3>{title}</h3>
                {text && <p>{text}</p>}
                <Link className="button" href={href}>
                  <span>
                    Conhecer a formação<span className="sr-only">: {title}</span>
                  </span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </li>
          )
        );
      })}
    </ul>
  );
}
