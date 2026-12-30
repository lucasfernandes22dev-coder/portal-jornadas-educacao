import type { FormationId } from "@/data/formations";

/**
 * Fotos oficiais em public/formacoes/<formação>/<ano>/, com o número do original (1.png → 01.webp).
 * `scenes` traz o texto alternativo de cada número: descrever a cena, sem nomear pessoas.
 */
export const photosOf = (formation: FormationId, year: number, scenes: Record<number, string>) =>
  Object.entries(scenes).map(([number, alt]) => ({
    src: `/formacoes/${formation}/${year}/${number.padStart(2, "0")}.webp`,
    alt,
    width: 1600,
    height: 1131,
  }));
