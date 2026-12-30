import type { FormationProfile } from "@/lib/formation-content";
import { StepIcon } from "../jornadas/step-icon";
import styles from "./formation-profile.module.css";

/** Posição de cada círculo e do seu nome, nas cores das faixas da jornada. */
const circles = [
  { cx: 220, cy: 150, x: 220, y: 88 },
  { cx: 146, cy: 278, x: 98, y: 318 },
  { cx: 294, cy: 278, x: 342, y: 318 },
];

/** Três círculos que se encontram no centro, com a descrição de cada pilar ao lado. */
export function PillarsDiagram({ center, items }: Omit<FormationProfile["pillars"], "title">) {
  const names = items.map((item) => item.title);
  return (
    <div className={styles.pillars}>
      <svg
        className={styles.diagram}
        viewBox="0 0 440 430"
        role="img"
        aria-label={`Diagrama: os pilares ${names.slice(0, -1).join(", ")} e ${names.at(-1)} se encontram no centro, em ${center}.`}
      >
        <g className={styles.circles}>
          {circles.map(({ cx, cy }) => (
            <circle key={cx} cx={cx} cy={cy} r="134" />
          ))}
        </g>
        <circle className={styles.core} cx="220" cy="235" r="78" />
        {circles.map(({ x, y }, index) => (
          <text key={x} x={x} y={y} className={styles.pillarName}>
            {names[index]}
          </text>
        ))}
        <text className={styles.coreName}>
          {center.split(" ").map((word, index, words) => (
            <tspan key={word} x="220" y={240 + (index - (words.length - 1) / 2) * 20}>
              {word}
            </tspan>
          ))}
        </text>
      </svg>
      <ul>
        {items.map((item) => (
          <li key={item.title}>
            <span className={styles.icon}>
              <StepIcon name={item.icon} />
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
