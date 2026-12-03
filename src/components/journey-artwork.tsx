import Image from "next/image";
import type { ThemeId } from "@/lib/types";
import jornada from "@/assets/journeys/jornada-formativa.jpg";
import paz from "@/assets/journeys/paz.jpg";
import antirracista from "@/assets/journeys/antirracista.jpg";
import sustentavel from "@/assets/journeys/sustentavel.jpg";
import mulher from "@/assets/journeys/mulher.jpg";

const artwork = { jornada, paz, antirracista, sustentavel, mulher };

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
  return (
    <Image
      className="journey-artwork"
      src={artwork[theme]}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
    />
  );
}
