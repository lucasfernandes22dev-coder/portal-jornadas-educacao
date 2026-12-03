import { journeyBrandPaths } from "@/data/journey-art";

export function JourneyBrand({ subtitle = true }: { subtitle?: boolean }) {
  return (
    <span className="journey-brand">
      <svg
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        {journeyBrandPaths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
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
