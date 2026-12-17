import Image from "next/image";
import auditorio from "@/assets/jornada-fotos/auditorio.webp";
import cartilha from "@/assets/jornada-fotos/cartilha.webp";
import mudas from "@/assets/jornada-fotos/mudas.webp";
import styles from "./jornadas-institutional.module.css";

const photos = [
  {
    src: cartilha,
    alt: "Mão segura a cartilha de orientação Minha Escola é Antirracista, da Jornada Formativa, diante do palco de um auditório.",
  },
  {
    src: auditorio,
    alt: "Participantes sentados em um auditório leem o material da Jornada Formativa.",
  },
  {
    src: mudas,
    alt: "Mudas de plantas embaladas em papel pardo, com etiquetas da Jornada Formativa, sobre uma mesa.",
  },
];

/** Três fotos oficiais ao lado da visão geral; no computador, a altura acompanha a do texto. */
export function OverviewPhotos() {
  return (
    <div className={styles.overviewPhotos}>
      {photos.map(({ src, alt }) => (
        <div key={src.src}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1000px) 60vw, 420px"
            placeholder="blur"
          />
        </div>
      ))}
    </div>
  );
}
