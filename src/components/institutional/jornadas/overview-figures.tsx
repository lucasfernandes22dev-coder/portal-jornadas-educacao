"use client";
import { MapPin, MonitorPlay } from "lucide-react";
import { usePortal } from "@/components/portal-provider";
import { formatNumber } from "@/lib/jornadas-content";
import { overviewFigures } from "@/lib/overview-figures";
import styles from "./jornadas-institutional.module.css";

const plural = (value: number, one: string, many: string) =>
  `${formatNumber(value)} ${value === 1 ? one : many}`;

/**
 * Fora da página desde 29/12/2026: o lugar passou ao fluxo Da formação à prática escolar.
 * Ao lado do texto da Visão geral: inscrições, formações e municípios, com os lugares onde as
 * formações acontecem. Tudo vem dos eventos publicados no portal (dados de demonstração).
 */
export function OverviewFigures() {
  const { state } = usePortal();
  const figures = overviewFigures(state.events, state.registrations);
  const stats = [
    { value: figures.registrations, label: figures.registrations === 1 ? "inscrição" : "inscrições" },
    { value: figures.formations, label: figures.formations === 1 ? "formação" : "formações" },
    { value: figures.cities, label: figures.cities === 1 ? "município" : "municípios" },
  ];
  return (
    <div className={styles.overviewFigures}>
      <dl className={styles.overviewStats}>
        {stats.map(({ value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{formatNumber(value)}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.overviewPlaces}>
        <h3>Onde as formações acontecem</h3>
        {figures.places.length ? (
          <ul>
            {figures.places.map((place) => {
              const Icon = place.name === "On-line" ? MonitorPlay : MapPin;
              return (
                <li key={place.name}>
                  <Icon size={20} aria-hidden="true" />
                  <div>
                    <p>
                      <strong>{place.name}</strong>
                      {place.gre && <span> · {place.gre}</span>}
                    </p>
                    <p>{plural(place.formations, "formação", "formações")}</p>
                    {place.venues.length > 0 && (
                      <ul className={styles.overviewVenues}>
                        {place.venues.map((venue) => (
                          <li key={venue}>{venue}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className={styles.overviewEmpty}>
            Os lugares aparecem aqui assim que houver formações publicadas.
          </p>
        )}
      </div>
    </div>
  );
}
