import type { JornadasContent } from "@/lib/jornadas-content";
import { Section } from "./section";
import { StepIcon } from "./step-icon";
import styles from "./jornadas-institutional.module.css";

export function FormationPillars({ content }: { content: JornadasContent["pillars"] }) {
  return (
    <Section id="pilares" heading={content} tone="canvas" className={styles.pillarsSection}>
      <ol className={styles.pillars}>
        {content.items.map((item, index) => (
          <li key={item.title}>
            <StepIcon name={item.icon} />
            <span className={styles.pillarNumber} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className={styles.display}>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
