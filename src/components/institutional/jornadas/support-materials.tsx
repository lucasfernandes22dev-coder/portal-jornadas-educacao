import Image from "next/image";
import { Download, Eye, RefreshCw } from "lucide-react";
import { formationOf } from "@/data/formations";
import { fileSummary, type JornadasContent } from "@/lib/jornadas-content";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

/** Oculta sem materiais. Documento sem arquivo aparece "Em atualização", sem botões. */
export function SupportMaterials({ content }: { content: JornadasContent["materials"] }) {
  if (!content.items.length) return null;
  return (
    <Section id="materiais" heading={content}>
      <ul className={styles.materials}>
        {content.items.map(
          ({ category, title, description, cover, formationId, year, file }) => (
            <li key={title}>
              {cover && (
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  sizes="180px"
                />
              )}
              <p className="eyebrow">{category}</p>
              <h3 className={styles.display}>{title}</h3>
              {description && <p>{description}</p>}
              {(formationId || year) && (
                <p>
                  {[formationId && formationOf(formationId).title, year]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
              {file ? (
                <>
                  <p className={styles.source}>{fileSummary(file)}</p>
                  <div className={styles.materialActions}>
                    <a
                      className="button button-outline button-small"
                      href={file.href}
                      target="_blank"
                      rel="noopener"
                    >
                      <Eye size={16} aria-hidden="true" /> Visualizar
                      <span className="sr-only"> {title} em nova aba</span>
                    </a>
                    <a className="button button-small" href={file.href} download>
                      <Download size={16} aria-hidden="true" /> Baixar
                      <span className="sr-only"> {title}</span>
                    </a>
                  </div>
                </>
              ) : (
                <p className={styles.updating}>
                  <RefreshCw size={16} aria-hidden="true" /> Em atualização
                </p>
              )}
            </li>
          ),
        )}
      </ul>
    </Section>
  );
}
