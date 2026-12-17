import Image from "next/image";
import gefdpLogo from "@/assets/branding/gefdp-logo.png";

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
