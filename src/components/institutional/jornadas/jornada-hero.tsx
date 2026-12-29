import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GefdpSignatureWhite } from "@/components/brand-assets";
import { JourneyBrand } from "@/components/journey-brand";
import type { FormationId } from "@/data/formations";
import type { JornadasContent } from "@/lib/jornadas-content";
import { SealPicker } from "./seal-picker";
import styles from "./jornadas-institutional.module.css";

/** Abertura da página inicial quando não há inscrições abertas. */
export function JornadaHero({
  content,
  href,
  themes,
}: {
  content: JornadasContent["hero"];
  /** Destino do botão. */
  href: string;
  /** Jornadas representadas por seus selos, que também aplicam suas cores ao portal. */
  themes: FormationId[];
}) {
  return (
    <section className={styles.opening} aria-labelledby="abertura-titulo">
      {/* Ondas da Arte 1 da Jornada Formativa, nas cores do tema. */}
      <svg
        className={styles.waves}
        viewBox="0 0 1308 924"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M0 0H906C925 60 935 90 941 110C1000 330 1100 450 1192 543C1260 610 1290 690 1308 762V924H0Z" />
        <path d="M0 0H458C470 45 480 80 487 110C530 350 720 560 772 809C780 850 790 890 800 924H0Z" />
        <path d="M0 367C30 435 65 500 115 545C200 620 260 690 285 809C292 850 300 890 308 924H0Z" />
      </svg>
      <div className={`container ${styles.hero}`}>
        <div>
          <h1 id="abertura-titulo">{content.title}</h1>
          <p className="lead">{content.text}</p>
          <div className="button-row">
            <Link className="button" href={href}>
              {content.action} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={styles.heroBrand}>
          <JourneyBrand />
          <SealPicker themes={themes} />
        </div>
      </div>
      {/* Assinatura institucional centralizada sobre as ondas, abaixo do cartão. */}
      <div className={`container ${styles.heroSignature}`}>
        <span className={styles.signaturePill}>
          <GefdpSignatureWhite />
        </span>
      </div>
    </section>
  );
}
