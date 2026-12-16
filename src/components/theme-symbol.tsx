import { categoryOf } from "@/data/formations";
import {
  antiracistFistPaths,
  journeyBrandPaths,
  peaceFlagPaths,
} from "@/data/journey-art";
import type { ThemeId } from "@/lib/types";

export function ThemeSymbol({
  theme,
  size = 32,
}: {
  theme: ThemeId;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {theme === "paz" && peaceFlagPaths.map((d, i) => <path key={i} d={d} />)}
      {theme === "antirracista" &&
        antiracistFistPaths.map((d, i) => <path key={i} d={d} />)}
      {theme === "sustentavel" && (
        <>
          <path d="M9 22C32 18 50 31 46 53C24 65 7 48 9 22ZM91 17C67 13 48 28 54 50C76 61 95 42 91 17Z" />
          <path d="M43 49C45 57 52 64 51 83H55C56 64 51 58 59 47L56 45C50 52 49 58 49 62C47 57 45 53 46 49Z" />
        </>
      )}
      {theme === "mulher" && (
        <g transform="rotate(-20 50 50)">
          <path
            fillRule="evenodd"
            d="M50 7a29 29 0 1 0 0 58a29 29 0 1 0 0-58Zm0 13a16 16 0 1 1 0 32a16 16 0 1 1 0-32Z"
          />
          <path d="M44 61h12v29H44zM35 73h30v12H35z" />
        </g>
      )}
      {/* Símbolos provisórios até a definição das identidades oficiais. */}
      {theme === "nova-jornada" &&
        journeyBrandPaths.map((d, i) => <path key={i} d={d} />)}
      {categoryOf(theme).id === "liderancas" && (
        <path d="M50 14a15 15 0 1 1 0 30a15 15 0 1 1 0-30ZM21 28a11 11 0 1 1 0 22a11 11 0 1 1 0-22ZM79 28a11 11 0 1 1 0 22a11 11 0 1 1 0-22ZM27 84V68a23 23 0 0 1 46 0V84ZM4 76V68a17 17 0 0 1 19-14a32 32 0 0 0-5 14v8ZM96 76V68a17 17 0 0 0-19-14a32 32 0 0 1 5 14v8Z" />
      )}
      {categoryOf(theme).id === "talk-learn" && (
        <path
          fillRule="evenodd"
          d="M16 14H84a10 10 0 0 1 10 10V60a10 10 0 0 1-10 10H50L28 88V70H16A10 10 0 0 1 6 60V24A10 10 0 0 1 16 14ZM24 32v7H76v-7ZM24 47v7H60v-7Z"
        />
      )}
    </svg>
  );
}
