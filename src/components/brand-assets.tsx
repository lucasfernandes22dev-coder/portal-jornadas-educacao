import Image from "next/image";
import gefdpLogo from "@/assets/branding/gefdp-logo.png";
import formationIdentity from "@/assets/branding/formacoes-identidade.png";

export function GefdpLogo() {
  return (
    <span className="gefdp-logo">
      <Image
        src={gefdpLogo}
        alt="Gerência Executiva de Formação e Desenvolvimento dos Profissionais de Educação — GEFDP"
        sizes="(max-width: 580px) 440px, 500px"
      />
    </span>
  );
}

export function FormationIdentity({
  eager = false,
  caption = true,
  sizes = "(max-width: 580px) calc(100vw - 36px), (max-width: 876px) calc(100vw - 56px), 820px",
}: {
  eager?: boolean;
  caption?: boolean;
  sizes?: string;
}) {
  return (
    <figure className="formation-identity">
      <Image
        src={formationIdentity}
        loading={eager ? "eager" : "lazy"}
        alt="Frente Estratégica Formação — Formar para transformar. Jornada Formativa com os selos das quatro temáticas."
        sizes={sizes}
      />
      {caption && <figcaption>Frente Estratégica Formação · Jornada Formativa</figcaption>}
    </figure>
  );
}
