import Image from "next/image";
import { Check } from "lucide-react";
import type { JornadasContent } from "@/lib/jornadas-content";
import { Section } from "./section";
import { StepIcon } from "./step-icon";
import styles from "./jornadas-institutional.module.css";

/** Compromisso e realização institucional: o texto termina na lista de valores. */
export function InstitutionalCommitment({
  content,
}: {
  content: JornadasContent["commitment"];
}) {
  return (
    <Section id="realizacao" heading={content} tone="soft" className={styles.commitment}>
      <div className={styles.commitmentText}>
        <p>{content.text}</p>
        <ul>
          {content.values.map((value) => (
            <li key={value}>
              <Check size={18} strokeWidth={2.5} aria-hidden="true" />
              {value}
            </li>
          ))}
        </ul>
      </div>
      <ul className={styles.institutions}>
        {content.institutions.map((item) => (
          <li key={item.acronym}>
            {item.logo ? (
              <Image
                className={styles.logo}
                src={item.logo.src}
                alt={item.logo.alt}
                width={item.logo.width}
                height={item.logo.height}
                sizes="220px"
              />
            ) : (
              <span className={styles.institutionIcon}>
                <StepIcon name={item.icon} />
              </span>
            )}
            <h3 className={styles.display}>{item.acronym}</h3>
            <p>{item.name}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
