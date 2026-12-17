import type { JornadasContent } from "@/lib/jornadas-content";
import { InstitutionalPartners } from "./institutional-partners";
import { SectionHeading } from "./section";
import styles from "./jornadas-institutional.module.css";

export function ProjectOverview({
  content,
  partners,
}: {
  content: JornadasContent["overview"];
  partners: JornadasContent["partners"];
}) {
  return (
    <section id="o-projeto" className={styles.section} aria-labelledby="o-projeto-titulo">
      <div className={`container ${styles.overview}`}>
        <div>
          <SectionHeading id="o-projeto" heading={content} />
          {content.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <InstitutionalPartners content={partners} />
      </div>
    </section>
  );
}
