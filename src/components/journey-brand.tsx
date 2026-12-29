import type { ReactNode } from "react";
import { journeyBrandPaths } from "@/data/journey-art";

/** Símbolo da Jornada Formativa, sem o nome. */
export function JourneyMark() {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" focusable="false">
      {journeyBrandPaths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/** `mark` substitui o símbolo; o cabeçalho usa para mostrar a formação em destaque. */
export function JourneyBrand({
  subtitle = true,
  mark,
}: {
  subtitle?: boolean;
  mark?: ReactNode;
}) {
  return (
    <span className="journey-brand">
      {mark ?? <JourneyMark />}
      <span className="journey-wordmark">
        <span>Jornada</span>
        {" "}
        <strong>Formativa</strong>
        {subtitle && (
          <>
            {" "}
            <small>Educação Sem Barreiras</small>
          </>
        )}
      </span>
    </span>
  );
}
