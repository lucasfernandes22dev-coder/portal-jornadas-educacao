import Link from "next/link";
import { categories, publicFormations } from "@/data/formations";
import { ThemeSeal } from "./theme-seal";
import { JourneyPattern } from "./journey-pattern";
export function ThemeCards() {
  return categories.map((category) => (
    <div className="category-group" key={category.id}>
      <h3 className="category-title">{category.title}</h3>
      <div className="theme-grid">
        {publicFormations
          .filter((t) => t.categoryId === category.id)
          .map((t) => (
            <Link
              key={t.id}
              className={`theme-card theme-${t.id}`}
              href={`/eventos#${category.id}`}
            >
              <div className="theme-card-art">
                <JourneyPattern theme={t.id} />
                <ThemeSeal theme={t.id} size={140} />
              </div>
              <div className="theme-card-content">
                <span className="small theme-label">
                  {category.label.toLocaleUpperCase("pt-BR")}
                </span>
                <h3>
                  <span>{t.titleLead}</span>{" "}
                  <strong>{t.titleEmphasis}</strong>
                </h3>
                <p>{t.description}</p>
                <span className="theme-card-link">
                  Ver eventos <span aria-hidden="true">+</span>
                </span>
              </div>
            </Link>
          ))}
      </div>
    </div>
  ));
}
