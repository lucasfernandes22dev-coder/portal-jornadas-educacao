import map from "@/data/institutional/mapa-municipios.json";
import type { JornadasContent } from "@/lib/jornadas-content";
import { ReachExplorer } from "./reach-explorer";
import { Section } from "./section";
import styles from "./reach-map.module.css";

/**
 * Mapa de Alcance: escolas por município da Paraíba. Os dados vêm da planilha da equipe, por
 * scripts/gerar-mapa-escolas.mjs. Sem municípios, a seção não aparece.
 */
export function ReachMap({ content }: { content: JornadasContent["reach"] }) {
  if (!map.municipalities.length) return null;
  return (
    <Section id="alcance" heading={content} tone="canvas" className={styles.compact}>
      <ReachExplorer />
      <p className={styles.source}>{content.source}</p>
    </Section>
  );
}
