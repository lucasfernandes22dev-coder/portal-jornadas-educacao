import Image from "next/image";
import { categoryOf, formationOf } from "@/data/formations";
import type { ThemeId } from "@/lib/types";
import { JourneyPattern } from "./journey-pattern";
import jornada from "@/assets/journeys/jornada-formativa.jpg";
import paz from "@/assets/journeys/paz.jpg";
import antirracista from "@/assets/journeys/antirracista.jpg";
import sustentavel from "@/assets/journeys/sustentavel.jpg";
import mulher from "@/assets/journeys/mulher.jpg";
import styles from "./provisional-artwork.module.css";

const artwork: Partial<Record<ThemeId | "jornada", typeof jornada>> = {
  jornada,
  paz,
  antirracista,
  sustentavel,
  mulher,
};

export function JourneyArtwork({
  theme,
  alt = "",
  eager = false,
  sizes = "(max-width: 580px) calc(100vw - 36px), (max-width: 1100px) 50vw, 300px",
}: {
  theme: ThemeId | "jornada";
  alt?: string;
  eager?: boolean;
  sizes?: string;
}) {
  const source = artwork[theme];
  // Formações ainda sem arte oficial: composição neutra com o nome, sem simular uma marca.
  if (!source && theme !== "jornada")
    return (
      <div
        className={`journey-artwork theme-${theme} ${styles.artwork}`}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      >
        <JourneyPattern theme={theme} />
        <div className={styles.copy}>
          <span>{categoryOf(theme).label}</span>
          <strong>{formationOf(theme).title}</strong>
        </div>
      </div>
    );
  return (
    <Image
      className="journey-artwork"
      src={source || jornada}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
    />
  );
}
