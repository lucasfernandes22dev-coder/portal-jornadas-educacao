"use client";

import { useId } from "react";
import { themes } from "@/data/demo";
import type { ThemeId } from "@/lib/types";
import { ThemeSymbol } from "./theme-symbol";

export function ThemeSeal({
  theme,
  size = 144,
}: {
  theme: ThemeId;
  size?: number;
}) {
  const ringId = useId();
  const title = themes.find((item) => item.id === theme)!.title;
  return (
    <svg
      className={`theme-seal theme-${theme}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="100" cy="100" r="99" fill="var(--seal-color)" />
      <g fill="none" stroke="#17171f" strokeWidth="1.2">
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
        fill="#17171f"
        fontFamily="var(--font-montserrat), Arial, sans-serif"
        fontSize="8.8"
        textLength="412"
        lengthAdjust="spacingAndGlyphs"
      >
        <textPath href={`#${ringId}`}>
          <tspan fontWeight="700">{title.toLocaleUpperCase("pt-BR")}</tspan>
          {" · JORNADA FORMATIVA · EDUCAÇÃO SEM BARREIRAS · "}
        </textPath>
      </text>
      <g transform="translate(62 62) scale(.76)" color="#ffffff">
        <ThemeSymbol theme={theme} size={100} />
      </g>
    </svg>
  );
}
