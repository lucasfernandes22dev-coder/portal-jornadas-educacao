import {
  formatNumber,
  scoreText,
  type JornadasContent,
  type Score,
} from "@/lib/jornadas-content";
import { BarList } from "./bar-list";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

const ratio = ({ value, scale }: Score) =>
  (value - scale.min) / (scale.max - scale.min || 1);

/** Oculta enquanto não houver resultados oficiais ou depoimentos autorizados. */
export function EvaluationResults({
  content,
}: {
  content: JornadasContent["evaluations"];
}) {
  if (!content.items.length && !content.testimonials.length) return null;
  return (
    <Section id="avaliacoes" heading={content} tone="canvas">
      {[...content.items]
        .sort((a, b) => b.year - a.year)
        .map(({ year, overall, respondents, criteria, source }) => (
          <div key={year} className={styles.evaluation}>
            <div>
              <h3>Avaliação de {year}</h3>
              {overall && (
                <p>
                  <span className={styles.indicatorValue}>
                    {formatNumber(overall.value)}
                    {overall.scale.unit}
                  </span>
                  <strong>{overall.label}</strong>
                  {!overall.scale.unit &&
                    ` · escala de ${overall.scale.min} a ${overall.scale.max}`}
                </p>
              )}
              <p>{formatNumber(respondents)} respondentes</p>
              <p className={styles.source}>Fonte: {source}</p>
            </div>
            <BarList
              rows={criteria.map((score) => ({
                label: score.label,
                text: scoreText(score),
                ratio: ratio(score),
              }))}
            />
          </div>
        ))}
      {!!content.testimonials.length && (
        <ul className={styles.testimonials}>
          {content.testimonials.map((item) => (
            <li key={item.quote}>
              <blockquote>{item.quote}</blockquote>
              <p>
                <strong>{item.author}</strong>
                {item.role && ` · ${item.role}`} · {item.year}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
