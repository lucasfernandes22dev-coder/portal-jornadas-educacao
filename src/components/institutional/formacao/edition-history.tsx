import { editionEvaluations, editionFacts, type Edition } from "@/lib/formation-content";
import type { Heading } from "@/lib/jornadas-content";
import type { ThemeId } from "@/lib/types";
import { EvaluationPanel } from "../jornadas/evaluation-results";
import { YearTabs, yearTabId } from "./year-tabs";
import styles from "./formation-profile.module.css";

/**
 * Edições publicadas, por ano, com a avaliação dos participantes no mesmo painel, quando houver.
 * Com uma só edição, o ano aparece em destaque, sem abas.
 */
export function EditionHistory({
  editions,
  selected,
  onSelect,
  evaluationHeading,
  theme,
}: {
  editions: Edition[];
  selected: Edition;
  onSelect: (year: number) => void;
  evaluationHeading: Heading;
  theme: ThemeId;
}) {
  const several = editions.length > 1;
  const facts = editionFacts(selected);
  const [evaluation] = editionEvaluations(selected);
  return (
    <>
      {several && (
        <YearTabs
          years={editions.map(({ year }) => year)}
          selected={selected.year}
          onSelect={onSelect}
          label="Ano da edição"
          prefix="edicao"
          panelId="edicao-selecionada"
        />
      )}
      <div
        id="edicao-selecionada"
        className={styles.edition}
        {...(several && {
          role: "tabpanel",
          "aria-labelledby": yearTabId("edicao", selected.year),
          tabIndex: 0,
        })}
      >
        <p className={styles.editionYear}>
          <span className="sr-only">Edição de </span>
          {selected.year}
        </p>
        <div>
          {selected.axis && (
            <h3>
              <span className="eyebrow">Eixo temático</span> {selected.axis}
            </h3>
          )}
          {selected.description && <p>{selected.description}</p>}
          {facts.length > 0 && (
            <dl className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {evaluation && (
          <div id="avaliacoes" className={styles.editionEvaluation}>
            {evaluationHeading.eyebrow && <p className="eyebrow">{evaluationHeading.eyebrow}</p>}
            <h3>{evaluationHeading.title}</h3>
            <EvaluationPanel evaluation={evaluation} theme={theme} />
          </div>
        )}
      </div>
    </>
  );
}
