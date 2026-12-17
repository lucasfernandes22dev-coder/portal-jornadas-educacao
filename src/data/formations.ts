import type { Palette } from "@/lib/journeys/types";

/**
 * Catálogo institucional: Categoria > Formação permanente. Os eventos (edições) ficam na base
 * e apontam para a formação por `themeId`; por isso os IDs não mudam depois de usados.
 * Nova formação: acrescentar o ID, a entrada em `themes` e a classe `theme-<id>` em globals.css.
 * Conteúdos das páginas institucionais ficam em `institutional/`.
 */
export const categories = [
  {
    id: "jornadas",
    title: "Jornadas Formativas",
    label: "Jornada Formativa",
    description: "Temáticas que orientam as jornadas de formação nas escolas.",
  },
  {
    id: "liderancas",
    title: "Formação de Lideranças",
    label: "Formação de Lideranças",
    description: "Ações formativas para equipes de gestão.",
  },
  {
    id: "talk-learn",
    title: "Talk & Learn",
    label: "Talk & Learn",
    description: "Workshops de línguas.",
  },
] as const;
export type CategoryId = (typeof categories)[number]["id"];

export const formationIds = [
  "paz",
  "antirracista",
  "sustentavel",
  "mulher",
  "nova-jornada",
  "diretores",
  "gerencias-regionais",
  "lingua-inglesa",
  "espanhol",
] as const;
export type FormationId = (typeof formationIds)[number];

export type Formation = {
  id: FormationId;
  categoryId: CategoryId;
  title: string;
  titleLead: string;
  titleEmphasis: string;
  short: string;
  /** Vazia até a equipe fornecer o texto. */
  description: string;
  palette: Palette;
  /** Sem identidade oficial: apresentação neutra, sem selo, símbolo ou arte. */
  provisional?: boolean;
  /** Ainda sem temática definida: disponível na gestão, fora do catálogo público. */
  undefinedTheme?: boolean;
};

// Neutra, derivada dos tons de texto do portal, até a definição das identidades oficiais.
const provisionalPalette: Palette = {
  primary: "#2B2245",
  secondary: "#5F5679",
  accent: "#A995C7",
  complementary: "",
  background: "#F5F5F8",
};

export const themes: readonly Formation[] = [
  {
    id: "paz",
    categoryId: "jornadas",
    title: "Cultura de Paz nas Escolas",
    titleLead: "Cultura de",
    titleEmphasis: "Paz nas Escolas",
    short: "Cultura de paz",
    description:
      "Escuta, diálogo e convivência para transformar o cotidiano escolar.",
    palette: { primary: "#533A91", secondary: "#7974B5", accent: "#A995C7", complementary: "", background: "#F0EDF6" },
  },
  {
    id: "antirracista",
    categoryId: "jornadas",
    title: "Minha Escola é Antirracista",
    titleLead: "Minha Escola",
    titleEmphasis: "é Antirracista",
    short: "Educação antirracista",
    description:
      "Práticas pedagógicas que reconhecem identidades e promovem a equidade.",
    palette: { primary: "#EE8662", secondary: "#D97255", accent: "#E7B95F", complementary: "#FBE3B1", background: "#FFF1EB" },
  },
  {
    id: "sustentavel",
    categoryId: "jornadas",
    title: "Escola Sustentável",
    titleLead: "Escola",
    titleEmphasis: "Sustentável",
    short: "Sustentabilidade",
    description:
      "Novos olhares para o cuidado com a vida e com o nosso território.",
    palette: { primary: "#49D6C4", secondary: "#48B95D", accent: "#B4EC38", complementary: "#F4DC3B", background: "#EAFAF7" },
  },
  {
    id: "mulher",
    categoryId: "jornadas",
    title: "Prevenção e Enfrentamento à Violência Contra a Mulher",
    titleLead: "Prevenção e",
    titleEmphasis: "Enfrentamento à Violência Contra a Mulher",
    short: "Proteção às mulheres",
    description:
      "Educação, acolhimento e prevenção para uma sociedade mais justa.",
    palette: { primary: "#EE8AE5", secondary: "#E31A98", accent: "#A45BE6", complementary: "", background: "#FCEEFA" },
  },
  {
    id: "nova-jornada",
    categoryId: "jornadas",
    title: "Nova Jornada Formativa",
    titleLead: "Nova",
    titleEmphasis: "Jornada Formativa",
    short: "Nova jornada",
    description: "",
    palette: provisionalPalette,
    provisional: true,
    undefinedTheme: true,
  },
  {
    id: "diretores",
    categoryId: "liderancas",
    title: "Formações dos Diretores",
    titleLead: "Formações dos",
    titleEmphasis: "Diretores",
    short: "Diretores",
    description: "",
    palette: provisionalPalette,
    provisional: true,
  },
  {
    id: "gerencias-regionais",
    categoryId: "liderancas",
    title: "Formação Inicial das Gerências Regionais de Educação",
    titleLead: "Formação Inicial das",
    titleEmphasis: "Gerências Regionais de Educação",
    short: "Gerências Regionais",
    description: "",
    palette: provisionalPalette,
    provisional: true,
  },
  {
    id: "lingua-inglesa",
    categoryId: "talk-learn",
    title: "Workshop de Língua Inglesa",
    titleLead: "Workshop de",
    titleEmphasis: "Língua Inglesa",
    short: "Língua Inglesa",
    description: "",
    palette: provisionalPalette,
    provisional: true,
  },
  {
    id: "espanhol",
    categoryId: "talk-learn",
    title: "Workshop de Espanhol",
    titleLead: "Workshop de",
    titleEmphasis: "Espanhol",
    short: "Espanhol",
    description: "",
    palette: provisionalPalette,
    provisional: true,
  },
];
export const publicFormations = themes.filter((item) => !item.undefinedTheme);
export const formationOf = (id: FormationId) =>
  themes.find((item) => item.id === id)!;
/** Página institucional permanente; indefinida enquanto a formação não tiver temática. */
export const formationHref = (id: FormationId) =>
  formationOf(id).undefinedTheme ? undefined : `/formacoes/${id}`;
export const categoryOf = (id: FormationId) =>
  categories.find((item) => item.id === formationOf(id).categoryId)!;
