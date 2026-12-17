import { ArrowRight } from "lucide-react";
import type { JornadasContent } from "@/lib/jornadas-content";
import { Section } from "./section";
import { StepIcon } from "./step-icon";
import styles from "./jornadas-institutional.module.css";

export function ImplementationFlow({ content }: { content: JornadasContent["flow"] }) {
  return (
    <Section id="fluxo" heading={content} tone="canvas">
      <ol className={styles.flow}>
        {content.items.map((item, index) => (
          <li key={item.title}>
            <StepIcon name={item.icon} size={24} />
            {/* Sem caixa alta por estilo: preserva a sigla GREs. */}
            <h3 className={styles.displayAsIs}>{item.title}</h3>
            <p>{item.text}</p>
            {index < content.items.length - 1 && (
              <span className={styles.flowArrow} aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
