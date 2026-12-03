import Link from "next/link";
import { themes } from "@/data/demo";
import { ThemeSeal } from "./theme-seal";
import { JourneyPattern } from "./journey-pattern";
export function ThemeCards() {
  return (
    <div className="theme-grid">
      {themes.map((t) => (
        <Link
          key={t.id}
          className={`theme-card theme-${t.id}`}
          href={`/eventos?formacao=${t.id}`}
        >
          <div className="theme-card-art">
            <JourneyPattern theme={t.id} />
            <ThemeSeal theme={t.id} size={140} />
          </div>
          <div className="theme-card-content">
            <span className="small theme-label">JORNADA FORMATIVA</span>
            <h3>
              <span>{t.titleLead}</span>{" "}
              <strong>{t.titleEmphasis}</strong>
            </h3>
            <p>{t.description}</p>
            <span className="theme-card-link">
              Explorar formação <span aria-hidden="true">+</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
