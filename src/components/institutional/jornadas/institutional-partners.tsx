import Image from "next/image";
import type { Institution, JornadasContent } from "@/lib/jornadas-content";
import styles from "./jornadas-institutional.module.css";

export function InstitutionLogo({ logo }: Pick<Institution, "logo">) {
  return (
    logo && (
      <Image
        className={styles.logo}
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        sizes="220px"
      />
    )
  );
}

export function InstitutionalPartners({
  content,
}: {
  content: JornadasContent["partners"];
}) {
  return (
    <div className={styles.partners}>
      <h3 className={styles.display}>{content.title}</h3>
      <ul>
        {content.items.map((group) => (
          <li key={group[0].acronym}>
            <p className={styles.display}>
              {group.map((item) => item.acronym).join(" · ")}
            </p>
            {group.map((item, index) => (
              <div key={item.acronym}>
                <p>{index ? item.name : <strong>{item.name}</strong>}</p>
                {item.description && <p>{item.description}</p>}
                <InstitutionLogo logo={item.logo} />
              </div>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}
