import styles from "./jornadas-institutional.module.css";

/** Barras horizontais de uma só cor, com o valor sempre escrito ao lado do nome. */
export function BarList({
  rows,
}: {
  rows: { label: string; text: string; ratio: number }[];
}) {
  return (
    <dl className={styles.bars}>
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>
            {row.text}
            <span className={styles.barTrack} aria-hidden="true">
              <span style={{ width: `${Math.min(1, Math.max(0, row.ratio)) * 100}%` }} />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
