import type { JornadasContent } from "@/lib/jornadas-content";
import { OverviewPhotos } from "./overview-photos";
import { SectionHeading } from "./section";
import styles from "./jornadas-institutional.module.css";

export function ProjectOverview({ content }: { content: JornadasContent["overview"] }) {
  return (
    <section id="o-projeto" className={styles.section} aria-labelledby="o-projeto-titulo">
      <div className={`container ${styles.overview}`}>
        <div>
          <SectionHeading id="o-projeto" heading={content} />
          {content.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <OverviewPhotos />
      </div>
    </section>
  );
}
