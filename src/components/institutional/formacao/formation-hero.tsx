import { categoryOf, type Formation } from "@/data/formations";
import type { PortalEvent } from "@/lib/types";
import { RegistrationAction } from "../../formation-bar";
import { JourneyPattern } from "../../journey-pattern";
import { ThemeSeal } from "../../theme-seal";
import styles from "./formation-profile.module.css";

/** Abertura da formação: faixas e cartão na linguagem da capa oficial, com título, inscrição e selo. */
export function FormationHero({
  formation,
  tagline,
  intro,
  open,
  soonLabel,
}: {
  formation: Formation;
  tagline: string;
  intro?: string;
  open: PortalEvent[];
  soonLabel: string;
}) {
  return (
    <section id="apresentacao" className={styles.hero} aria-labelledby="apresentacao-titulo">
      <JourneyPattern theme={formation.id} />
      <div className={`container ${styles.heroCard}`}>
        <div>
          <p className="eyebrow">{categoryOf(formation.id).label}</p>
          <h1 id="apresentacao-titulo">{formation.title}</h1>
          <p className={styles.tagline}>{tagline}</p>
          {intro && <p className={styles.intro}>{intro}</p>}
          <div className={styles.heroAction}>
            <RegistrationAction
              open={open}
              listId="edicoes-abertas-abertura"
              soonLabel={soonLabel}
            />
          </div>
        </div>
        <ThemeSeal theme={formation.id} size={280} />
      </div>
    </section>
  );
}
