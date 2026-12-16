import { Breadcrumb, PageHeading } from "@/components/ui";
import { ThemeCards } from "@/components/theme-cards";
import { FormationIdentity } from "@/components/brand-assets";
export default function Formacoes() {
  return (
    <div className="container page-content">
      <Breadcrumb current="Formações" />
      <PageHeading
        eyebrow="EDUCAÇÃO SEM BARREIRAS"
        title="Caminhos para transformar."
      >
        <p>
          Explore as formações de cada categoria e encontre seus eventos
          demonstrativos.
        </p>
      </PageHeading>
      <FormationIdentity eager />
      <ThemeCards />
      <p className="muted mt-8">
        Identidade visual inicial para validação. As identidades da Formação de
        Lideranças e do Talk & Learn ainda serão definidas.
      </p>
    </div>
  );
}
