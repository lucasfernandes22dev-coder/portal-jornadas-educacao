import type { KeyboardEvent } from "react";
import { nextTab } from "@/lib/tabs";
import styles from "./formation-profile.module.css";

export const yearTabId = (prefix: string, year: number) => `${prefix}-${year}`;

/** Escolha do ano, em ordem crescente. `prefix` identifica o grupo na página. */
export function YearTabs({
  years,
  selected,
  onSelect,
  label,
  prefix,
  panelId,
}: {
  years: number[];
  selected: number;
  onSelect: (year: number) => void;
  label: string;
  prefix: string;
  panelId: string;
}) {
  const ordered = [...years].sort((a, b) => a - b);
  function navigate(event: KeyboardEvent, index: number) {
    const next = nextTab(event.key, index, ordered.length);
    if (next === undefined) return;
    event.preventDefault();
    onSelect(ordered[next]);
    document.getElementById(yearTabId(prefix, ordered[next]))?.focus();
  }
  return (
    <div className={styles.years} role="tablist" aria-label={label}>
      {ordered.map((year, index) => (
        <button
          key={year}
          type="button"
          role="tab"
          id={yearTabId(prefix, year)}
          aria-selected={year === selected}
          aria-controls={panelId}
          tabIndex={year === selected ? 0 : -1}
          onClick={() => onSelect(year)}
          onKeyDown={(event) => navigate(event, index)}
        >
          {year}
        </button>
      ))}
    </div>
  );
}
