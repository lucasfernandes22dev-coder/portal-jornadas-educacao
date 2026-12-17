import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryTabs } from "@/components/category-tabs";
import { JornadasInstitutional } from "@/components/institutional/jornadas/jornadas-institutional";
import { categoryContent } from "@/data/institutional";
import { jornadasContent } from "@/data/institutional/jornadas";

export const metadata: Metadata = { title: "Como Funciona" };
export default function ComoFunciona() {
  return (
    <div className="page-content">
      <div className="container">
        <div className="page-heading category-heading">
          <h1 className="sr-only">Como Funciona</h1>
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
          jornadas={<JornadasInstitutional content={jornadasContent} />}
          content={{
            liderancas: categoryContent("liderancas"),
            "talk-learn": categoryContent("talk-learn"),
          }}
        />
      </Suspense>
    </div>
  );
}
