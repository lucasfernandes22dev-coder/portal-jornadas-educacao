import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryTabs } from "@/components/category-tabs";
import { ThematicJourneys } from "@/components/institutional/jornadas/thematic-journeys";
import { categoryContent } from "@/data/institutional";
import { jornadasContent } from "@/data/institutional/jornadas";

// No menu, a página se chama "Jornada"; o endereço /como-funciona foi mantido.
export const metadata: Metadata = { title: "Jornada" };
export default function ComoFunciona() {
  return (
    <div className="page-content">
      <div className="container">
        <div className="page-heading category-heading">
          <h1 className="sr-only">Jornada</h1>
          <p className="eyebrow">EDUCAÇÃO SEM BARREIRAS</p>
          <p className="muted lead">Conheça nossos projetos e formações</p>
        </div>
      </div>
      <Suspense
        fallback={
          <p className="container" role="status">
            Preparando as categorias de formação…
          </p>
        }
      >
        <CategoryTabs
          jornadas={<ThematicJourneys id="tematicas" content={jornadasContent.themes} />}
          content={{
            liderancas: categoryContent("liderancas"),
            "talk-learn": categoryContent("talk-learn"),
          }}
        />
      </Suspense>
    </div>
  );
}
