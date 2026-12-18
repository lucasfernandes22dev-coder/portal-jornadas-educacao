import type { CSSProperties } from "react";
import { formationIds, formationOf, type FormationId } from "../data/formations";
import { contrast } from "./journeys/identity";
import type { Palette } from "./journeys/types";

/**
 * Identidade visual dinâmica do portal. As cores oficiais vêm do catálogo em data/formations.ts;
 * daqui saem só as tonalidades derivadas. Os valores institucionais ficam em app/portal-theme.css.
 */
export type PortalTheme = "institucional" | FormationId;
/** Cookie de sessão com a jornada escolhida nos selos. Guarda somente essa preferência visual. */
export const themeCookie = "portal-tema";

const official = (id?: FormationId): PortalTheme =>
  id && !formationOf(id).provisional ? id : "institucional";

/** Valor guardado ou clicado que corresponde a uma jornada com identidade oficial. */
export const themePreference = (value?: string) =>
  formationIds.find((id) => id === value && official(id) === id);

/** Áreas internas: só cabeçalho e rodapé acompanham o tema. */
export const isInternal = (pathname: string) =>
  /^\/(admin|participante)(\/|$)/.test(pathname);

/** Qual identidade vale em cada página; regras em docs/ESPECIFICACAO_IDENTIDADE_DINAMICA.md. */
export function resolvePortalTheme({
  pathname,
  preference,
  highlighted,
  event,
}: {
  pathname: string;
  preference?: FormationId;
  /** Formação do evento aberto exibido na abertura da home. */
  highlighted?: FormationId;
  /** Formação do evento da página `/eventos/<id>`. */
  event?: FormationId;
}): PortalTheme {
  const formation = formationIds.find(
    (id) => pathname === `/formacoes/${id}` || pathname === `/formacoes/${id}/`,
  );
  if (formation) return official(formation);
  if (event) return official(event);
  // A gestão nem sempre recebe os eventos no layout: segue apenas a escolha manual.
  if (/^\/admin(\/|$)/.test(pathname)) return official(preference);
  if (pathname === "/") return official(highlighted ?? preference);
  return official(preference ?? highlighted);
}

const channels = (hex: string) =>
  [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16));
const toHex = (values: number[]) =>
  `#${values.map((value) => Math.round(value).toString(16).padStart(2, "0")).join("")}`;
/** Mistura linear: 0 mantém a primeira cor, 1 resulta na segunda. */
function mix(from: string, to: string, amount: number) {
  const target = channels(to);
  return toHex(channels(from).map((value, i) => value + (target[i] - value) * amount));
}
function toHsl(hex: string) {
  const [r, g, b] = channels(hex).map((value) => value / 255);
  const max = Math.max(r, g, b);
  const range = max - Math.min(r, g, b);
  const lightness = max - range / 2;
  const hue = !range
    ? 0
    : max === r
      ? ((g - b) / range) % 6
      : max === g
        ? (b - r) / range + 2
        : (r - g) / range + 4;
  return {
    hue: hue * 60,
    saturation: range ? range / (1 - Math.abs(2 * lightness - 1)) : 0,
    lightness,
  };
}
function fromHsl(hue: number, saturation: number, lightness: number) {
  const spread = saturation * Math.min(lightness, 1 - lightness);
  return toHex(
    [0, 8, 4].map((offset) => {
      const k = (((offset + hue / 30) % 12) + 12) % 12;
      return 255 * (lightness - spread * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
    }),
  );
}
/** Mesmo matiz, mais escuro ou mais claro, até atingir o contraste pedido com todas as cores. */
function shade(
  color: string,
  step: 1 | -1,
  against: string[],
  ratio: number,
  saturation?: number,
) {
  const hsl = toHsl(color);
  let { lightness } = hsl;
  let result = fromHsl(hsl.hue, saturation ?? hsl.saturation, lightness);
  while (
    lightness > 0.01 &&
    lightness < 0.99 &&
    against.some((other) => contrast(result, other) < ratio)
  ) {
    lightness += step / 100;
    result = fromHsl(hsl.hue, saturation ?? hsl.saturation, lightness);
  }
  return result;
}

const white = "#FFFFFF";
/** Texto fixo dos cartões claros das seções institucionais. */
const cardInk = "#252535";
const waves = ({ primary, secondary, accent, complementary }: Palette) => ({
  "--portal-wave-1": primary,
  "--portal-wave-2": secondary,
  "--portal-wave-3": accent,
  "--portal-wave-4": complementary || mix(primary, white, 0.64),
});

/**
 * Paletas claras: a cor oficial vira fundo, com texto escuro; títulos e links usam a cor
 * secundária escurecida. Todos os pares são conferidos em tests/portal-theme.test.ts.
 */
function derive(palette: Palette) {
  const { primary, secondary, accent, background } = palette;
  const tint = mix(primary, white, 0.78);
  const tintStrong = mix(primary, white, 0.64);
  const ink = shade(secondary, -1, [white], 13, 0.5);
  const onPrimary = shade(ink, -1, [primary], 4.6);
  const text = shade(secondary, -1, [white, background, tint, tintStrong], 4.6);
  const canvas = mix(background, white, 0.4);
  return {
    "--portal-primary": primary,
    "--portal-on-primary": onPrimary,
    "--portal-on-primary-soft": onPrimary,
    "--portal-on-primary-line": mix(primary, onPrimary, 0.5),
    "--portal-highlight": onPrimary,
    "--portal-secondary": secondary,
    "--portal-accent": accent,
    "--portal-accent-surface": shade(accent, 1, [cardInk], 4.6),
    "--portal-primary-text": text,
    "--portal-focus": text,
    "--portal-hover": shade(text, -1, [white], 8),
    "--portal-soft": background,
    "--portal-tint": tint,
    "--portal-tint-strong": tintStrong,
    "--portal-ink": ink,
    "--portal-muted": shade(secondary, -1, [tintStrong], 4.6, 0.2),
    "--portal-line": mix(primary, white, 0.8),
    "--portal-canvas": canvas,
    // Sobretítulo: a cor de destaque da jornada, para se distinguir do título.
    "--portal-eyebrow": shade(accent, -1, [white, background, canvas, tint, tintStrong], 4.6),
    "--portal-eyebrow-on-primary": shade(accent, -1, [primary], 4.6),
    ...waves(palette),
  };
}

const institutional = formationOf("paz").palette;
export const portalThemeColors: Partial<Record<PortalTheme, Record<string, string>>> =
  Object.fromEntries(
    formationIds
      .filter((id) => official(id) === id)
      .map((id) => {
        const { palette } = formationOf(id);
        // A paleta oficial da Cultura de Paz é a institucional: só as ondas mudam.
        return [id, palette === institutional ? waves(palette) : derive(palette)];
      }),
  );
/**
 * Jornadas da troca automática de cores na home, intercaladas com a identidade institucional.
 * Fica de fora a Cultura de Paz, cuja paleta oficial é a própria institucional.
 */
export const cycleThemes = formationIds.filter(
  (id) => !!portalThemeColors[id]?.["--portal-primary"],
);
/** Tempo de cada cor na troca automática: institucional e jornada. */
export const cycleTiming = { institutional: 8000, journey: 6000 };
/** Sem entrada, valem os valores institucionais da folha de estilo. */
export const portalThemeStyle = (theme: PortalTheme) =>
  portalThemeColors[theme] as CSSProperties | undefined;