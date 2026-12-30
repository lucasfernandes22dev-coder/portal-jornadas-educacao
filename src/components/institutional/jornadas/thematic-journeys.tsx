import { FormationCards } from "@/components/formation-cards";
import type { JornadasContent } from "@/lib/jornadas-content";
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
    <Section id={id} heading={content} className={styles.thematic}>
      <FormationCards items={content.items} />
    </Section>
  );
}
