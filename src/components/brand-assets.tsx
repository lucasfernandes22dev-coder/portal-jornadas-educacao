import Image from "next/image";
import gefdpLogo from "@/assets/branding/gefdp-logo.png";
import gefdpLogoBranca from "@/assets/branding/gefdp-logo-branca.png";

/** Assinatura institucional em branco, para fundos coloridos. */
export function GefdpSignatureWhite() {
  return (
    <span className="gefdp-signature-white">
      <Image
        src={gefdpLogoBranca}
        alt="Jornada Formativa, Gerência Executiva de Formação e Desenvolvimento dos Profissionais de Educação, Secretaria de Estado da Educação e Governo da Paraíba"
        // PNG original (83 KB) sem recompressão: os textos finos ficam nítidos.
        unoptimized
      />
    </span>
  );
}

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
