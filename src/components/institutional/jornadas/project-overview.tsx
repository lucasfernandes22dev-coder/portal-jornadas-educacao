import type { JornadasContent } from "@/lib/jornadas-content";
import { ImplementationFlow } from "./implementation-flow";
import { SectionHeading } from "./section";
import styles from "./jornadas-institutional.module.css";

export function ProjectOverview({
  content,
  flow,
}: {
  content: JornadasContent["overview"];
  flow: JornadasContent["flow"];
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
        <ImplementationFlow content={flow} />
      </div>
    </section>
  );
}
