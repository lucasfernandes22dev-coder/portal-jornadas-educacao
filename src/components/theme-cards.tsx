import Link from "next/link";
import {
  categories,
  formationHref,
  publicFormations,
  type CategoryId,
} from "@/data/formations";
import { ThemeSeal } from "./theme-seal";
import { JourneyPattern } from "./journey-pattern";
/** Formações identificadas de uma categoria, com acesso à página institucional de cada uma. */
export function ThemeCards({ categoryId }: { categoryId: CategoryId }) {
  const category = categories.find((item) => item.id === categoryId)!;
  const formations = publicFormations.filter((t) => t.categoryId === categoryId);
  return (
    <div className={`theme-grid${formations.length < 3 ? " theme-grid-pair" : ""}`}>
      {formations.map((t) => (
        <Link
          key={t.id}
          className={`theme-card theme-${t.id}`}
          href={formationHref(t.id)!}
        >
          {!t.provisional && (
            <div className="theme-card-art">
              <JourneyPattern theme={t.id} />
              <ThemeSeal theme={t.id} size={140} />
            </div>
          )}
          <div className="theme-card-content">
            <span className="small theme-label">
              {category.label.toLocaleUpperCase("pt-BR")}
            </span>
            <h3>
              <span>{t.titleLead}</span> <strong>{t.titleEmphasis}</strong>
            </h3>
            {t.description && <p>{t.description}</p>}
            <span className="theme-card-link">
              Conhecer a formação <span aria-hidden="true">+</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
