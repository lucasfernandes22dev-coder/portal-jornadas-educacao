import { Clock, Headset } from "lucide-react";
import { contact } from "@/data/institutional/contact";
import type { JornadasContent } from "@/lib/jornadas-content";
import { Section } from "./section";
import displays from "./jornadas-institutional.module.css";
import styles from "./support-desk.module.css";

/**
 * Suporte e Dúvidas. A central de atendimento ainda não existe: o botão fica desativado e o
 * e-mail institucional atende até lá.
 */
export function SupportDesk({ content }: { content: JornadasContent["support"] }) {
  return (
    <Section id="suporte" heading={content} tone="soft" className={styles.section}>
      <div className={styles.card}>
        <div>
          <span className={styles.icon}>
            <Headset size={30} aria-hidden="true" />
          </span>
          <p className={styles.text}>{content.text}</p>
          <button type="button" className={`button ${styles.action}`} disabled>
            <Headset size={18} aria-hidden="true" />
            {content.action} <span className={styles.badge}>Em breve</span>
          </button>
          <p className={styles.note}>
            <Clock size={16} aria-hidden="true" />
            <span>
              {content.note} Enquanto isso, escreva para{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>.
            </span>
          </p>
        </div>
        <ul className={styles.topics}>
          {content.topics.map((topic) => (
            <li key={topic.title}>
              <h3 className={displays.display}>{topic.title}</h3>
              <p>{topic.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
