import type {
  Breakdown,
  Evaluation,
  Heading,
  Indicator,
  JornadasContent,
  Material,
  Picture,
  Score,
  Step,
} from "./jornadas-content";

/**
 * Modelo da página própria de uma formação, em três partes independentes:
 * - conteúdo permanente (`FormationProfile`, exceto `editions`);
 * - histórico, em `editions`, com resultados, materiais e fotos de cada ano;
 * - inscrições, que não ficam aqui: vêm dos eventos da base, como nas demais páginas.
 * Objeto serializável. Campo ausente significa "não informado" e oculta o bloco; nunca usar zero
 * ou texto provisório no lugar de uma informação desconhecida.
 */
export type FormationProfile = {
  tagline: string;
  about: Heading & { paragraphs: string[] };
  objectives: Heading & { items: Step[] };
  /** Três pilares, no diagrama com `center` ao meio. */
  pillars: Heading & { center: string; items: [Step, Step, Step] };
  practices: Heading & { items: (Step & { photo?: Picture })[] };
  history: Heading;
  results: Heading;
  evaluations: Heading;
  materials: Heading;
  gallery: Heading;
  registrations: Heading;
  commitment: JornadasContent["commitment"];
  editions: Edition[];
};

export type Edition = {
  year: number;
  /** Data ou período de realização, como deve ser lido. */
  period?: string;
  axis?: string;
  description?: string;
  workload?: string;
  modality?: string;
  audience?: string;
  photos?: Picture[];
  materials?: Material[];
  indicators?: Partial<Record<IndicatorKey, EditionIndicator>>;
  /** Participação por GRE e outras distribuições, em barras. */
  breakdowns?: Breakdown[];
  evaluation?: Pick<Evaluation, "respondents" | "source"> & {
    scores: Partial<Record<CriterionKey, Omit<Score, "label">>>;
  };
};
type EditionIndicator = Pick<Indicator, "value" | "suffix" | "description" | "source">;

/** Indicadores previstos, na ordem de exibição. */
export const indicatorLabels = {
  inscritos: "Inscritos",
  credenciados: "Credenciados",
  escolas: "Escolas representadas",
  municipios: "Municípios alcançados",
  gres: "GREs contempladas",
  certificados: "Certificados emitidos",
  satisfacao: "Índice de satisfação",
} as const;
export type IndicatorKey = keyof typeof indicatorLabels;

/** Critérios de avaliação previstos; a satisfação geral aparece em destaque. */
export const criterionLabels = {
  geral: "Satisfação geral",
  palestras: "Qualidade das palestras",
  organizacao: "Organização do evento",
  relevancia: "Relevância da temática",
  aplicabilidade: "Aplicabilidade pedagógica",
} as const;
export type CriterionKey = keyof typeof criterionLabels;

const keysOf = <K extends string>(labels: Record<K, string>) => Object.keys(labels) as K[];
const isFilled = (value: unknown) =>
  typeof value === "string"
    ? !!value.trim()
    : Array.isArray(value)
      ? value.length > 0
      : !!value && Object.keys(value).length > 0;

/** Edições com alguma informação além do ano, da mais recente para a mais antiga. */
export const publishedEditions = (editions: Edition[]) =>
  editions
    .filter(({ year, ...content }) => year && Object.values(content).some(isFilled))
    .sort((a, b) => b.year - a.year);

/** Edições com fotografias, da mais recente para a mais antiga. */
export const galleryEditions = (editions: Edition[]) =>
  publishedEditions(editions).flatMap(({ year, photos }) =>
    photos?.length ? [{ year, photos }] : [],
  );

export const editionIndicators = ({ year, indicators = {} }: Edition): Indicator[] =>
  keysOf(indicatorLabels).flatMap((key) => {
    const item = indicators[key];
    return item ? [{ ...item, title: indicatorLabels[key], year }] : [];
  });

export function editionEvaluations({ year, evaluation }: Edition): Evaluation[] {
  if (!evaluation) return [];
  const { scores, ...source } = evaluation;
  const [overall, ...criteria] = keysOf(criterionLabels).map((key) => {
    const score = scores[key];
    return score && { ...score, label: criterionLabels[key] };
  });
  const filled = criteria.filter((score) => !!score);
  return overall || filled.length ? [{ year, ...source, overall, criteria: filled }] : [];
}

/** Informações curtas da edição, somente as preenchidas. */
export const editionFacts = (edition: Edition) =>
  [
    { label: "Realização", value: edition.period },
    { label: "Carga horária", value: edition.workload },
    { label: "Modalidade", value: edition.modality },
    { label: "Público-alvo", value: edition.audience },
  ].filter((fact): fact is { label: string; value: string } => !!fact.value?.trim());

/** Materiais de todas as edições publicadas; não mudam com o ano selecionado. */
export const profileMaterials = (editions: Edition[]) =>
  publishedEditions(editions).flatMap(({ year, materials = [] }) =>
    materials.map((item) => ({ ...item, year: item.year ?? year })),
  );

/** Atalhos da barra: só as seções presentes na página com a edição selecionada. */
export function profileSections(profile: FormationProfile, edition?: Edition) {
  const results =
    edition &&
    (editionIndicators(edition).length || edition.breakdowns?.some(({ rows }) => rows.length));
  return [
    { id: "apresentacao", label: "Apresentação" },
    { id: "sobre", label: "Sobre" },
    { id: "objetivos", label: "Objetivos" },
    { id: "pilares", label: "Pilares" },
    { id: "praticas", label: "Na escola" },
    edition && { id: "edicoes", label: "Edições" },
    results && { id: "numeros", label: "Resultados" },
    edition && editionEvaluations(edition).length && { id: "avaliacoes", label: "Avaliações" },
    galleryEditions(profile.editions).length && { id: "galeria", label: "Galeria" },
    profileMaterials(profile.editions).length && { id: "materiais", label: "Materiais" },
    { id: "inscricoes", label: "Inscrições" },
    { id: "realizacao", label: "Realização" },
  ].filter((section) => !!section);
}
