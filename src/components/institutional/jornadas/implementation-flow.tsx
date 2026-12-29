import type { JornadasContent } from "@/lib/jornadas-content";
import { StepIcon } from "./step-icon";
import styles from "./jornadas-institutional.module.css";

/** Da formação à prática escolar: etapas ligadas por uma linha, ao lado do texto da Visão geral. */
export function ImplementationFlow({ content }: { content: JornadasContent["flow"] }) {
  return (
    <div id="fluxo" className={styles.flowPanel}>
      <h3 className={styles.display}>{content.title}</h3>
      <ol className={styles.flow}>
        {content.items.map((item) => (
          <li key={item.title}>
            <span className={styles.flowIcon}>
              <StepIcon name={item.icon} size={24} />
            </span>
            <div>
              {/* Sem caixa alta por estilo: preserva a sigla GREs. */}
              <h4 className={styles.displayAsIs}>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
