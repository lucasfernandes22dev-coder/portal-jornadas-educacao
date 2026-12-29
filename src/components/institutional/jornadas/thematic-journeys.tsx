import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JourneyArtwork } from "@/components/journey-artwork";
import { formationHref, formationOf } from "@/data/formations";
import type { JornadasContent } from "@/lib/jornadas-content";
import { themeAnchor } from "@/lib/jornadas-content";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

/** Leva à página de cada formação, onde ficam as regras de inscrição. */
export function ThematicJourneys({
  id,
  content,
}: {
  id: string;
  content: JornadasContent["themes"];
}) {
  return (
    <Section id={id} heading={content}>
      <ul className={styles.themes}>
        {content.items.map(({ formationId, text }, index) => {
          const { title } = formationOf(formationId);
          const href = formationHref(formationId);
          return (
            href && (
              <li
                key={formationId}
                id={themeAnchor(formationId)}
                className={`theme-${formationId}`}
              >
                <JourneyArtwork
                  theme={formationId}
                  eager={index < 2}
                  alt={`Arte oficial da jornada ${title}`}
                  sizes="(max-width: 800px) calc(100vw - 36px), 590px"
                />
                <div>
                  <h3 className={styles.display}>{title}</h3>
                  <p>{text}</p>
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
    </Section>
  );
}
