import Image from "next/image";
import { Download, Eye, RefreshCw } from "lucide-react";
import { formationOf } from "@/data/formations";
import {
  fileSummary,
  materialGroups,
  type JornadasContent,
  type Material,
} from "@/lib/jornadas-content";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

/**
 * Oculta sem materiais. Documento sem arquivo aparece "Em atualização", sem botões. Com
 * `groupByYear`, materiais de mais de um ano são separados por ano, do mais recente ao mais antigo.
 */
export function SupportMaterials({
  content,
  groupByYear = false,
}: {
  content: JornadasContent["materials"];
  groupByYear?: boolean;
}) {
  const { items } = content;
  if (!items.length) return null;
  const groups = groupByYear ? materialGroups(items) : [{ items }];
  return (
    <Section id="materiais" heading={content}>
      {groups.length > 1 ? (
        groups.map((group) => (
          <div key={group.year ?? "outros"} className={styles.materialYear}>
            <h3>{group.year ?? "Outros materiais"}</h3>
            <MaterialList items={group.items} heading="h4" />
          </div>
        ))
      ) : (
        <MaterialList items={items} heading="h3" />
      )}
    </Section>
  );
}

function MaterialList({ items, heading: Title }: { items: Material[]; heading: "h3" | "h4" }) {
  return (
    <ul className={styles.materials}>
      {items.map(({ category, title, description, cover, formationId, year, file }) => (
        <li key={title}>
          {cover && (
            <Image
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              sizes="240px"
            />
          )}
          <div>
            <p className="eyebrow">{category}</p>
            <Title className={styles.display}>{title}</Title>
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
          </div>
        </li>
      ))}
    </ul>
  );
}
