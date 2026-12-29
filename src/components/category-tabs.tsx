"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, type KeyboardEvent, type ReactNode } from "react";
import { categories, type CategoryId } from "@/data/formations";
import { filledSections, type InstitutionalContent } from "@/lib/institutional";
import { nextTab } from "@/lib/tabs";
import { InstitutionalSections } from "./institutional-sections";
import { ThemeCards } from "./theme-cards";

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
      <div className="container">
        <div className="category-tabs" role="tablist" aria-label="Categorias de formação">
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
              {category.title}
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
          aria-labelledby={`aba-${category.id}`}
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
              <ThemeCards categoryId={category.id} />
            </>
          )}
        </div>
      ))}
    </>
  );
}
