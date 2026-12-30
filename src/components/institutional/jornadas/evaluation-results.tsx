import {
  formatNumber,
  scoreValue,
  type Evaluation,
  type JornadasContent,
  type Score,
} from "@/lib/jornadas-content";
import type { ThemeId } from "@/lib/types";
import { JourneyPattern } from "../../journey-pattern";
import { ThemeSeal } from "../../theme-seal";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

const ratio = ({ value, scale }: Score) =>
  (value - scale.min) / (scale.max - scale.min || 1);

/** Avaliações de todos os anos. Oculta sem resultados oficiais ou depoimentos autorizados. */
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
        .map((item) => (
          <div key={item.year} className={styles.evaluationYear}>
            <h3>Avaliação de {item.year}</h3>
            <EvaluationPanel evaluation={item} />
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

/**
 * Avaliação de um ano: quem respondeu (ou, sem esse dado, quem participou), em destaque, e as notas
 * em barras, com a satisfação geral à frente. Com `theme`, o cartão traz as ondas e o selo da formação.
 */
export function EvaluationPanel({
  evaluation: { respondents, attendees, overall, criteria, note, source },
  theme,
}: {
  evaluation: Evaluation;
  theme?: ThemeId;
}) {
  const people =
    respondents !== undefined
      ? {
          count: respondents,
          label: "participantes responderam à avaliação",
          detail: "Número de respostas, não de inscritos ou credenciados.",
        }
      : attendees !== undefined && {
          count: attendees,
          label: "participantes no evento",
          detail: "Presença no evento, não o número de respostas à avaliação.",
        };
  return (
    <div className={styles.evaluation}>
      {people && (
        <div className={styles.respondents}>
          {theme && (
            <div className={styles.respondentsArt}>
              <JourneyPattern theme={theme} />
              <ThemeSeal theme={theme} size={132} />
            </div>
          )}
          <div className={styles.respondentsText}>
            <p>
              <span className={styles.indicatorValue}>{formatNumber(people.count)}</span>{" "}
              <strong>{people.label}</strong>
            </p>
            <p>{people.detail}</p>
          </div>
        </div>
      )}
      <dl className={styles.scores}>
        {overall && <ScoreCard score={overall} className={styles.overall} />}
        {criteria.map((score) => (
          <ScoreCard key={score.label} score={score} />
        ))}
      </dl>
      {note && <p className={styles.evaluationNote}>{note}</p>}
      {source && <p className={styles.source}>Fonte: {source}</p>}
    </div>
  );
}
function ScoreCard({ score, className }: { score: Score; className?: string }) {
  const { min, max, unit } = score.scale;
  return (
    <div className={className}>
      <dt>{score.label}</dt>
      <dd>
        <span className={styles.scoreValue}>{scoreValue(score)}</span>
        {!unit && (
          <small>
            de {min} a {max}
          </small>
        )}
        <span className={styles.scoreTrack} aria-hidden="true">
          <span style={{ width: `${Math.min(1, Math.max(0, ratio(score))) * 100}%` }} />
        </span>
      </dd>
    </div>
  );
}