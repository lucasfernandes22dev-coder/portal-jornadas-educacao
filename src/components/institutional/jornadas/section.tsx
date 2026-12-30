import type { ReactNode } from "react";
import type { Heading } from "@/lib/jornadas-content";
import styles from "./jornadas-institutional.module.css";

export function SectionHeading({
  id,
  heading,
  extra,
}: {
  id: string;
  heading: Heading;
  extra?: ReactNode;
}) {
  return (
    <header className={styles.heading}>
      {heading.eyebrow && <p className="eyebrow">{heading.eyebrow}</p>}
      <h2 id={`${id}-titulo`}>{heading.title}</h2>
      {heading.intro && <p>{heading.intro}</p>}
      {extra}
    </header>
  );
}

/** Faixa de largura total com título; o fundo varia para alternar a composição da página. */
export function Section({
  id,
  heading,
  tone = "plain",
  className = "",
  headingExtra,
  children,
}: {
  id: string;
  heading: Heading;
  tone?: "plain" | "canvas" | "purple" | "soft";
  /** Ajustes de espaçamento de uma seção específica. */
  className?: string;
  /** Conteúdo junto ao título, abaixo dele. */
  headingExtra?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${styles.section} ${styles[tone] ?? ""} ${className}`}
      aria-labelledby={`${id}-titulo`}
    >
      {/* Faixas curvas discretas, na linguagem das artes das jornadas. */}
      {tone === "purple" && (
        <svg
          className={styles.curves}
          viewBox="0 0 400 240"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M106 0H228C248 95 191 137 226 240H117C140 158 85 86 106 0Z" />
          <path d="M228 0H331C306 105 324 158 373 240H226C191 137 248 95 228 0Z" />
          <path d="M331 0H400V240H373C324 158 306 105 331 0Z" />
        </svg>
      )}
      <div className="container">
        <SectionHeading id={id} heading={heading} extra={headingExtra} />
        {children}
      </div>
    </section>
  );
}
