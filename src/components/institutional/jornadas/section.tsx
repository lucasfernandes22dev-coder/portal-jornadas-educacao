import type { ReactNode } from "react";
import type { Heading } from "@/lib/jornadas-content";
import styles from "./jornadas-institutional.module.css";

export function SectionHeading({ id, heading }: { id: string; heading: Heading }) {
  return (
    <header className={styles.heading}>
      {heading.eyebrow && <p className="eyebrow">{heading.eyebrow}</p>}
      <h2 id={`${id}-titulo`}>{heading.title}</h2>
      {heading.intro && <p>{heading.intro}</p>}
    </header>
  );
}

/** Faixa de largura total com título; o fundo varia para alternar a composição da página. */
export function Section({
  id,
  heading,
  tone = "plain",
  children,
}: {
  id: string;
  heading: Heading;
  tone?: "plain" | "canvas" | "purple" | "soft";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${styles.section} ${styles[tone] ?? ""}`}
      aria-labelledby={`${id}-titulo`}
    >
      <div className="container">
        <SectionHeading id={id} heading={heading} />
        {children}
      </div>
    </section>
  );
}
