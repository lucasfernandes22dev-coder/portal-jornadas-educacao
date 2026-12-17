/**
 * Conteúdo institucional de uma categoria ou formação permanente, separado dos eventos.
 * Campo vazio significa "ainda não fornecido pela equipe": a página pública oculta o bloco.
 * Objeto serializável, para que a futura gestão administrativa o mantenha na base sem mudar as telas.
 */
export type InstitutionalContent = {
  about: string;
  history: string;
  objectives: string[];
  audience: string;
  indicators: { label: string; value: string; source: string }[];
  participation: {
    year: number;
    scope: "GRE" | "Município" | "Escola";
    name: string;
    participants: number;
  }[];
  evaluations: { year: number; title: string; summary: string }[];
  /** `href` sempre interno ao portal. */
  materials: { title: string; description: string; href: string }[];
  /** Somente fotografias autorizadas, com descrição para leitores de tela. */
  photos: {
    year: number;
    src: string;
    alt: string;
    width: number;
    height: number;
  }[];
  editions: { year: number; title: string; summary: string }[];
  extra: { title: string; text: string }[];
  banner?: { src: string; alt: string; width: number; height: number };
};

export const institutionalContent = (
  filled: Partial<InstitutionalContent> = {},
): InstitutionalContent => ({
  about: "",
  history: "",
  objectives: [],
  audience: "",
  indicators: [],
  participation: [],
  evaluations: [],
  materials: [],
  photos: [],
  editions: [],
  extra: [],
  ...filled,
});

const sections = [
  { id: "sobre", field: "about", label: "Sobre o projeto" },
  { id: "historico", field: "history", label: "Histórico e origem" },
  { id: "objetivos", field: "objectives", label: "Objetivos" },
  { id: "publico-alvo", field: "audience", label: "Público-alvo" },
  { id: "indicadores", field: "indicators", label: "Dados e indicadores" },
  { id: "participacao", field: "participation", label: "Participação" },
  { id: "avaliacoes", field: "evaluations", label: "Avaliações anteriores" },
  { id: "materiais", field: "materials", label: "Cartilhas e materiais" },
  { id: "galeria", field: "photos", label: "Fotografias" },
  { id: "edicoes", field: "editions", label: "Histórico por ano" },
  { id: "mais", field: "extra", label: "Mais informações" },
] as const;
export type SectionField = (typeof sections)[number]["field"];

/** Seções com conteúdo cadastrado, na ordem da página. */
export const filledSections = (content: InstitutionalContent) =>
  sections.filter(({ field }) => {
    const value = content[field];
    return typeof value === "string" ? !!value.trim() : value.length > 0;
  });

/** Agrupa por ano, do mais recente para o mais antigo. */
export function byYear<T extends { year: number }>(items: T[]) {
  return [...new Set(items.map((item) => item.year))]
    .sort((a, b) => b - a)
    .map((year) => ({ year, items: items.filter((item) => item.year === year) }));
}
