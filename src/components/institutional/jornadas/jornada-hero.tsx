import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GefdpSignatureWhite } from "@/components/brand-assets";
import { JourneyBrand } from "@/components/journey-brand";
import { JourneyWaves } from "@/components/journey-waves";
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
      <JourneyWaves />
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
