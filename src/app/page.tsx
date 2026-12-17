import { HomeHighlight } from "@/components/home-highlight";
import { HomeSections } from "@/components/home-sections";
import { JornadaHero } from "@/components/institutional/jornadas/jornada-hero";
import { JornadasInstitutional } from "@/components/institutional/jornadas/jornadas-institutional";
import { jornadasContent } from "@/data/institutional/jornadas";

export default function Home() {
  return (
    <>
      <HomeHighlight
        fallback={
          <JornadaHero
            content={jornadasContent.hero}
            href="/como-funciona?aba=jornadas"
            themes={jornadasContent.themes.items.map((item) => item.formationId)}
          />
        }
      />
      <JornadasInstitutional content={jornadasContent} />
      <HomeSections />
    </>
  );
}