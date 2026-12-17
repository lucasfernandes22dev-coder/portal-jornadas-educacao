"use client";

import { useId, type CSSProperties } from "react";
import { categoryOf, formationOf } from "@/data/formations";
import type { ThemeId } from "@/lib/types";
import { ThemeSymbol } from "./theme-symbol";

export function ThemeSeal({
  theme,
  size = 144,
  style,
  iconUrl,
}: {
  theme: ThemeId;
  size?: number;
  style?: CSSProperties;
  iconUrl?: string;
}) {
  const ringId = useId();
  const { title, provisional } = formationOf(theme);
  const category = categoryOf(theme);
  const ring =
    category.id === "jornadas"
      ? " · JORNADA FORMATIVA · EDUCAÇÃO SEM BARREIRAS · "
      : ` · ${category.label.toLocaleUpperCase("pt-BR")} · GEFDP · SEE-PB · `;
  // Sem identidade oficial não há selo, a não ser com símbolo enviado pela gestão.
  if (provisional && !iconUrl) return null;
  return (
    <svg
      className={`theme-seal theme-${theme}`}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="100" cy="100" r="99" fill="var(--seal-color)" />
      <g fill="none" stroke="var(--seal-ink, #17171f)" strokeWidth="1.2">
        <circle cx="100" cy="100" r="85" />
        <circle cx="100" cy="100" r="54" />
      </g>
      <defs>
        <path
          id={ringId}
          d="M52.62 147.38a67 67 0 1 1 94.76 0a67 67 0 0 1-94.76 0"
        />
      </defs>
      <text
        fill="var(--seal-ink, #17171f)"
        fontSize="8.8"
        textLength="412"
        lengthAdjust="spacingAndGlyphs"
      >
        <textPath href={`#${ringId}`}>
          <tspan>{title.toLocaleUpperCase("pt-BR")}</tspan>
          {ring}
        </textPath>
      </text>
      {iconUrl ? <image href={iconUrl} x="62" y="62" width="76" height="76" preserveAspectRatio="xMidYMid meet"/> : <g transform="translate(62 62) scale(.76)" color="var(--seal-symbol, #ffffff)">
        <ThemeSymbol theme={theme} size={100} />
      </g>}
    </svg>
  );
}
