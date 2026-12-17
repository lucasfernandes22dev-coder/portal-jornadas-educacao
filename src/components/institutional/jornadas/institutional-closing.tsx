import Image from "next/image";
import type { JornadasContent } from "@/lib/jornadas-content";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

export function InstitutionalClosing({
  content,
}: {
  content: JornadasContent["closing"];
}) {
  return (
    <Section id="realizacao" heading={content} tone="soft">
      <p className={styles.closingText}>{content.text}</p>
      <ul className={styles.institutions}>
        {content.institutions.map((item) => (
          <li key={item.acronym}>
            {item.logo && (
              <Image
                className={styles.logo}
                src={item.logo.src}
                alt={item.logo.alt}
                width={item.logo.width}
                height={item.logo.height}
                sizes="220px"
              />
            )}
            <p className={styles.display}>{item.acronym}</p>
            <p>{item.name}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
