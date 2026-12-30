import type { FormationId } from "@/data/formations";
import { byYear } from "./institutional";

/**
 * Modelo do conteúdo institucional das Jornadas Formativas. Objeto serializável, para que uma
 * futura gestão administrativa o mantenha na base. Lista vazia oculta a seção correspondente.
 */
export type Heading = { eyebrow?: string; title: string; intro?: string };
export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Prévia desfocada enquanto a foto carrega (imagens importadas de src/assets). */
  blurDataURL?: string;
};

export type Institution = {
  /** Usado enquanto não houver logomarca. */
  icon: StepIcon;
  acronym: string;
  name: string;
  /** Responsabilidades e logomarca: somente as confirmadas pela instituição. */
  description?: string;
  logo?: Picture;
};
export type StepIcon =
  | "diagnostico"
  | "formacao"
  | "compartilhamento"
  | "acompanhamento"
  | "secretaria"
  | "regionais"
  | "escolas"
  | "estudantes"
  | "diversidade"
  | "consciencia"
  | "praticas"
  | "consumo"
  | "engajamento"
  | "ods"
  | "protagonismo"
  | "ambiental"
  | "economico"
  | "horta"
  | "residuos"
  | "agua"
  | "projetos"
  | "equidade"
  | "representatividade"
  | "enfrentamento"
  | "reconhecer"
  | "valorizar"
  | "transformar"
  | "literatura"
  | "ciencia"
  | "arte"
  | "conscientizacao"
  | "prevencao"
  | "acolhimento"
  | "direitos";
/** Pilar da formação ou etapa do fluxo de implementação. */
export type Step = { icon: StepIcon; title: string; text: string };

export type Indicator = {
  value: number;
  suffix?: string;
  title: string;
  description?: string;
  /** Ausente: indicador geral do projeto. */
  year?: number;
  source: string;
};
/** Distribuição por GRE, município, ano ou jornada, apresentada em barras. */
export type Breakdown = {
  title: string;
  unit: string;
  source: string;
  rows: { label: string; value: number }[];
};

export type Photo = Picture & {
  title: string;
  description?: string;
  year: number;
  formationId?: FormationId;
};
export type Milestone = {
  year: number;
  title: string;
  text: string;
  details?: string[];
  photos?: Photo[];
  indicators?: Indicator[];
};

/** Resultado na escala original do formulário; nunca convertido em percentual. */
export type Score = {
  label: string;
  value: number;
  /** `decimals`: casas decimais sempre exibidas (ex.: 2 em 9,50). */
  scale: { min: number; max: number; unit?: string; decimals?: number };
};
export type Evaluation = {
  year: number;
  /** Quem respondeu à avaliação; não é o total de inscritos nem de credenciados. */
  respondents?: number;
  /** Participantes no evento, quando não se sabe quantos responderam. */
  attendees?: number;
  overall?: Score;
  criteria: Score[];
  /** Texto que acompanha os resultados. */
  note?: string;
  source?: string;
};
/** Somente depoimentos com autorização de publicação. */
export type Testimonial = { quote: string; author: string; role?: string; year: number };

export type Material = {
  category: string;
  title: string;
  description?: string;
  /** Capa original do documento. */
  cover?: Picture;
  formationId?: FormationId;
  year?: number;
  /** Sem arquivo, o material aparece como "Em atualização", sem botões. `href` sempre interno. */
  file?: { href: string; type: string; bytes: number; pages?: number };
};

/** Informação curta de uma jornada (ex.: Público). Sem `value`, aparece como pendente. */
export type ThemeFact = { label: string; value: string };
export type ThemeItem = { formationId: FormationId; text: string; facts: ThemeFact[] };

export type JornadasContent = {
  hero: { title: string; text: string; action: string };
  overview: Heading & { paragraphs: string[] };
  /**
   * Cartões das formações na página inicial; usam as formações, os textos e as informações de
   * `themes`. `pending` aparece no lugar de uma informação ainda sem valor.
   */
  formations: Heading & { action: string; pending: string };
  pillars: Heading & { items: Step[] };
  flow: Heading & { items: Step[] };
  indicators: Heading & { items: Indicator[]; breakdowns: Breakdown[] };
  timeline: Heading & { items: Milestone[] };
  /** Mapa de Alcance; os números vêm de src/data/institutional/mapa-municipios.json. */
  reach: Heading & { source: string };
  themes: Heading & { items: ThemeItem[] };
  evaluations: Heading & { items: Evaluation[]; testimonials: Testimonial[] };
  gallery: Heading & { photos: Photo[] };
  materials: Heading & { items: Material[] };
  /** `values` completa a última frase de `text`. */
  commitment: Heading & {
    text: string;
    values: string[];
    institutions: Institution[];
    credits?: { title: string; names: string[] };
  };
  /** Suporte e Dúvidas; `action` fica desativada até existir a central de atendimento. */
  support: Heading & {
    text: string;
    action: string;
    note: string;
    topics: { title: string; text: string }[];
  };
};

/** Âncora de cada formação nas Temáticas Transversais da página Jornada. */
export const themeAnchor = (formationId: string) => `jornada-${formationId}`;

export const formatNumber = (value: number) => value.toLocaleString("pt-BR");

/** Anos com informações preenchidas, em ordem cronológica. */
export const publishedMilestones = (items: Milestone[]) =>
  items
    .filter((item) => item.title.trim() && item.text.trim())
    .sort((a, b) => a.year - b.year);

/** Indicadores gerais primeiro; depois os anuais, do mais recente para o mais antigo. */
export function indicatorGroups(items: Indicator[]) {
  const general = items.filter((item) => item.year === undefined);
  const yearly = items.filter(
    (item): item is Indicator & { year: number } => item.year !== undefined,
  );
  return [
    ...(general.length ? [{ label: "Geral", items: general }] : []),
    ...byYear(yearly).map((group) => ({ label: String(group.year), items: group.items })),
  ];
}

/** Materiais por ano, do mais recente ao mais antigo; um só grupo, sem ano, quando não há o que separar. */
export function materialGroups(items: Material[]): { year?: number; items: Material[] }[] {
  if (new Set(items.map(({ year }) => year)).size < 2) return [{ items }];
  const undated = items.filter(({ year }) => !year);
  return [
    ...byYear(items.flatMap((item) => (item.year ? [{ ...item, year: item.year }] : []))),
    ...(undated.length ? [{ items: undated }] : []),
  ];
}

/** Só a nota, com a unidade e as casas decimais da escala. */
export const scoreValue = ({ value, scale }: Score) =>
  (scale.decimals === undefined
    ? formatNumber(value)
    : value.toLocaleString("pt-BR", {
        minimumFractionDigits: scale.decimals,
        maximumFractionDigits: scale.decimals,
      })) + (scale.unit ?? "");
export const scoreText = (score: Score) =>
  score.scale.unit
    ? scoreValue(score)
    : `${scoreValue(score)} em escala de ${score.scale.min} a ${score.scale.max}`;

/** Ex.: "PDF · 14 MB · 31 páginas". */
export function fileSummary({ type, bytes, pages }: NonNullable<Material["file"]>) {
  const mega = bytes / 1024 ** 2;
  const size =
    mega >= 1
      ? `${mega.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB`
      : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return [type, size, pages && `${pages} ${pages === 1 ? "página" : "páginas"}`]
    .filter(Boolean)
    .join(" · ");
}
