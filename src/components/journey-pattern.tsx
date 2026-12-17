import { formationOf } from "@/data/formations";
import type { ThemeId } from "@/lib/types";

export function JourneyPattern({ theme }: { theme: ThemeId }) {
  if (formationOf(theme).provisional) return null;
  return (
    <svg
      className="journey-pattern"
      viewBox="0 0 400 240"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path fill="var(--ribbon-1)" d="M0 0H106C85 86 140 158 117 240H0Z" />
      <path fill="var(--ribbon-2)" d="M106 0H228C248 95 191 137 226 240H117C140 158 85 86 106 0Z" />
      <path fill="var(--ribbon-3)" d="M228 0H331C306 105 324 158 373 240H226C191 137 248 95 228 0Z" />
      <path fill="var(--ribbon-4)" d="M331 0H400V240H373C324 158 306 105 331 0Z" />
      {theme === "sustentavel" && (
        <g fill="none" stroke="#185e42" strokeWidth="1" opacity=".45">
          <path d="M17 240C39 170 12 69 93 12M29 165C7 113 46 97 46 139C66 99 91 121 29 165M39 86C25 43 57 32 61 60C84 27 115 54 39 86M298 240C324 177 290 101 367 17M307 168C277 126 315 106 321 139C348 103 371 135 307 168M325 86C307 44 346 31 346 59C371 28 399 61 325 86" />
        </g>
      )}
    </svg>
  );
}
