import {
  formatNumber,
  indicatorGroups,
  type Indicator,
  type JornadasContent,
} from "@/lib/jornadas-content";
import { BarList } from "./bar-list";
import { SectionHeading } from "./section";
import styles from "./jornadas-institutional.module.css";

export function IndicatorCards({ items }: { items: Indicator[] }) {
  return (
    <ul className={styles.indicatorCards}>
      {items.map((item) => (
        <li key={item.title}>
          <p className={styles.indicatorValue}>
            {formatNumber(item.value)}
            {item.suffix}
          </p>
          <p>
            <strong>{item.title}</strong>
          </p>
          {item.description && <p>{item.description}</p>}
          <p className={styles.source}>
            {item.year && `Ano de referência: ${item.year} · `}Fonte: {item.source}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Oculta enquanto não houver indicadores oficiais. */
export function JourneyIndicators({
  content,
}: {
  content: JornadasContent["indicators"];
}) {
  const groups = indicatorGroups(content.items);
  const breakdowns = content.breakdowns.filter((item) => item.rows.length);
  if (!groups.length && !breakdowns.length) return null;
  return (
    <section id="numeros" className={styles.numbers} aria-labelledby="numeros-titulo">
      <div className={styles.numbersTitle}>
        <SectionHeading id="numeros" heading={content} />
      </div>
      <div className={styles.numbersBody}>
        {groups.map((group) => (
          <div key={group.label}>
            {groups.length > 1 && <h3>{group.label}</h3>}
            <IndicatorCards items={group.items} />
          </div>
        ))}
        {breakdowns.map((item) => {
          const max = Math.max(...item.rows.map((row) => row.value));
          return (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <BarList
                rows={item.rows.map((row) => ({
                  label: row.label,
                  text: `${formatNumber(row.value)} ${item.unit}`,
                  ratio: max ? row.value / max : 0,
                }))}
              />
              <p className={styles.source}>Fonte: {item.source}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
