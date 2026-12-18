import { HomeHighlight } from "@/components/home-highlight";
import { HomeSections } from "@/components/home-sections";
import { JornadaHero } from "@/components/institutional/jornadas/jornada-hero";
import { JornadasInstitutional } from "@/components/institutional/jornadas/jornadas-institutional";
import { ScrollBrake } from "@/components/scroll-brake";
import { jornadasContent } from "@/data/institutional/jornadas";

export default function Home() {
  return (
    // Marca a home para a parada suave da rolagem em cada seção (globals.css).
    <div className="home-snap">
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
      <ScrollBrake selector=".home-snap > section" />
    </div>
  );
}