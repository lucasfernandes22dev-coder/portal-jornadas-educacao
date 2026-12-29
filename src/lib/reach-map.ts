export type Municipality = {
  /** Código do IBGE. */
  id: string;
  name: string;
  /** Uma GRE ou, se a planilha trouxer mais de uma, "3ª GRE e 8ª GRE". */
  gre: string;
  schools: number;
  path: string;
};

/** Se os dois municípios têm alguma GRE em comum. */
export const sharesGre = (a: { gre: string }, b: { gre: string }) => {
  const gres = b.gre.split(" e ");
  return a.gre.split(" e ").some((gre) => gres.includes(gre));
};
