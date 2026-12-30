"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, type KeyboardEvent, type ReactNode } from "react";
import { categories, publicFormations, type CategoryId } from "@/data/formations";
import { filledSections, type InstitutionalContent } from "@/lib/institutional";
import { nextTab } from "@/lib/tabs";
import { FormationCards } from "./formation-cards";
import { FormationIcon } from "./formation-icon";
import { InstitutionalSections } from "./institutional-sections";
import { JourneyWaves } from "./journey-waves";
import styles from "./category-tabs.module.css";

const formationsOf = (id: CategoryId) => publicFormations.filter((item) => item.categoryId === id);

/** A aba fica no endereço (`?aba=`), para permitir link direto e retorno pelo navegador. */
export function CategoryTabs({
  jornadas,
  content,
}: {
  /** Temáticas Transversais, geradas no servidor e com largura total. */
  jornadas: ReactNode;
  content: Record<Exclude<CategoryId, "jornadas">, InstitutionalContent>;
}) {
  const requested = useSearchParams().get("aba");
  // As abas aparecem depois do Suspense: se o Next rolou antes delas existirem, a âncora pedida
  // (ex.: "Detalhes" de Nossas formações, #jornada-paz) é levada à vista aqui.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, []);
  const selected = categories.find((item) => item.id === requested) ?? categories[0];
  const select = (id: CategoryId) =>
    window.history.replaceState(null, "", `?aba=${id}`);
  function navigate(event: KeyboardEvent, index: number) {
    const next = nextTab(event.key, index, categories.length);
    if (next === undefined) return;
    event.preventDefault();
    select(categories[next].id);
    document.getElementById(`aba-${categories[next].id}`)?.focus();
  }
  return (
    <>
      <div className={styles.band}>
        <JourneyWaves original />
        <div className={`container ${styles.tabs}`} role="tablist" aria-label="Categorias de formação">
          {categories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={`aba-${category.id}`}
              aria-controls={`painel-${category.id}`}
              aria-selected={category === selected}
              tabIndex={category === selected ? 0 : -1}
              onClick={() => select(category.id)}
              onKeyDown={(event) => navigate(event, index)}
            >
              <span className={styles.symbols} aria-hidden="true">
                {formationsOf(category.id).map(({ id }) => (
                  <span key={id} className={`theme-${id}`}>
                    <FormationIcon id={id} size={18} />
                  </span>
                ))}
              </span>
              <span className={styles.title} id={`titulo-aba-${category.id}`}>
                {category.title}
              </span>{" "}
              <span className={styles.count}>
                {formationsOf(category.id).length} formações
              </span>
            </button>
          ))}
        </div>
      </div>
      {categories.map((category) => (
        <div
          key={category.id}
          className={category.id === "jornadas" ? "panel-wide" : "container"}
          role="tabpanel"
          id={`painel-${category.id}`}
          aria-labelledby={`titulo-aba-${category.id}`}
          tabIndex={0}
          hidden={category !== selected}
        >
          {category.id === "jornadas" ? (
            jornadas
          ) : (
            <>
              <div className="category-intro">
                <h2>{category.title}</h2>
                <p className="muted lead">{category.description}</p>
                {!filledSections(content[category.id]).length && (
                  <p className="small muted">
                    A apresentação completa desta categoria será publicada pela
                    equipe responsável.
                  </p>
                )}
              </div>
              <InstitutionalSections
                content={content[category.id]}
                heading="h3"
                idPrefix={`${category.id}-`}
              />
              <FormationCards
                items={formationsOf(category.id).map(({ id, description }) => ({
                  formationId: id,
                  text: description,
                }))}
              />
            </>
          )}
        </div>
      ))}
    </>
  );
}
