import { Breadcrumb, PageHeading } from "@/components/ui";
import { ThemeCards } from "@/components/theme-cards";
import { FormationIdentity } from "@/components/brand-assets";
export default function Formacoes() {
  return (
    <div className="container page-content">
      <Breadcrumb current="Formações" />
      <PageHeading
        eyebrow="EDUCAÇÃO SEM BARREIRAS"
        title="Quatro caminhos para transformar."
      >
        <p>
          Explore cada temática e encontre seus eventos demonstrativos. As
          jornadas podem ser independentes ou incluir atividades internas.
        </p>
      </PageHeading>
      <FormationIdentity eager />
      <ThemeCards />
      <p className="muted mt-8">
        Identidade visual inicial para validação. As referências originais
        permanecem privadas.
      </p>
    </div>
  );
}
