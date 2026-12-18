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
  | "estudantes";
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
  scale: { min: number; max: number; unit?: string };
};
export type Evaluation = {
  year: number;
  respondents: number;
  overall?: Score;
  criteria: Score[];
  source: string;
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

export type JornadasContent = {
  hero: { title: string; text: string; action: string };
  overview: Heading & { paragraphs: string[] };
  /** Cartões das formações na página inicial; usam as formações e os textos de `themes`. */
  formations: Heading & { action: string };
  pillars: Heading & { items: Step[] };
  flow: Heading & { items: Step[] };
  indicators: Heading & { items: Indicator[]; breakdowns: Breakdown[] };
  timeline: Heading & { items: Milestone[] };
  themes: Heading & { items: { formationId: FormationId; text: string }[] };
  evaluations: Heading & { items: Evaluation[]; testimonials: Testimonial[] };
  gallery: Heading & { photos: Photo[] };
  materials: Heading & { items: Material[] };
  closing: Heading & { text: string; institutions: Institution[] };
};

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

export const scoreText = ({ value, scale }: Score) =>
  scale.unit
    ? `${formatNumber(value)}${scale.unit}`
    : `${formatNumber(value)} em escala de ${scale.min} a ${scale.max}`;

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
