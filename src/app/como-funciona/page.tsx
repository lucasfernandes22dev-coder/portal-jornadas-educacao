import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryTabs } from "@/components/category-tabs";
import { ThematicJourneys } from "@/components/institutional/jornadas/thematic-journeys";
import { categoryContent } from "@/data/institutional";
import { jornadasContent } from "@/data/institutional/jornadas";

// No menu, a página se chama "Jornadas"; o endereço /como-funciona foi mantido.
export const metadata: Metadata = { title: "Jornadas" };
export default function ComoFunciona() {
  return (
    <div className="page-content">
      <h1 className="sr-only">Jornadas</h1>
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
