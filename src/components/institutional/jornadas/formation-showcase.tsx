"use client";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { JourneyArtwork } from "@/components/journey-artwork";
import { usePortalTheme } from "@/components/portal-theme";
import { ThemeSymbol } from "@/components/theme-symbol";
import { formationOf, type FormationId } from "@/data/formations";
import { themeAnchor, type JornadasContent } from "@/lib/jornadas-content";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

/** Colunas da grade em cada largura (CSS): 4, 2 até 1100px e 1 até 640px. */
const columns = [4, 2, 1] as const;

/**
 * As quatro formações na página inicial, compactas e lado a lado. A da cor atual do portal abre,
 * logo abaixo da sua linha, um painel com a descrição, as informações da jornada e "Detalhes".
 */
export function FormationShowcase({
  content,
  themes,
}: {
  content: JornadasContent["formations"];
  themes: JornadasContent["themes"]["items"];
}) {
  // A jornada aberta é a das cores do portal: muda com a troca automática e com os selos, e
  // na cor institucional nenhuma fica aberta. Escolher um cartão também escolhe as cores.
  const { theme, choose } = usePortalTheme();
  const buttons = useRef(new Map<FormationId, HTMLButtonElement>());
  const items = themes.filter(({ formationId }) => !formationOf(formationId).provisional);
  const open = items.find(({ formationId }) => formationId === theme)?.formationId ?? null;
  if (!items.length) return null;
  const index = items.findIndex(({ formationId }) => formationId === open);
  const current = index >= 0 ? items[index] : null;
  // O painel ocupa a linha inteira, logo depois do último cartão da linha do escolhido.
  const panelOrder = Object.fromEntries(
    columns.map((cols) => {
      const last = Math.min((Math.floor(index / cols) + 1) * cols, items.length) - 1;
      return [`--order-${cols}`, last * 2 + 1];
    }),
  ) as CSSProperties;
  const close = () => {
    if (open) buttons.current.get(open)?.focus();
    choose();
  };

  return (
    <Section id="formacoes" heading={content} tone="soft" className={styles.showcaseSection}>
      <ul className={styles.showcase}>
        {items.map(({ formationId }, i) => {
          const { title } = formationOf(formationId);
          const selected = formationId === open;
          return (
            <li
              key={formationId}
              className={`theme-${formationId} ${styles.showcaseTile}`}
              style={{ order: i * 2 }}
              data-selected={selected || undefined}
            >
              <h3 className={styles.display}>
                <button
                  type="button"
                  ref={(node) => {
                    if (node) buttons.current.set(formationId, node);
                    else buttons.current.delete(formationId);
                  }}
                  aria-expanded={selected}
                  aria-controls={selected ? "formacao-aberta" : undefined}
                  onClick={() => choose(selected ? undefined : formationId)}
                >
                  <span className={styles.showcaseArt} aria-hidden="true">
                    <JourneyArtwork
                      theme={formationId}
                      sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 1100px) 45vw, 290px"
                    />
                    <span className={styles.showcaseIcon}>
                      <ThemeSymbol theme={formationId} size={24} />
                    </span>
                  </span>
                  <span className={styles.showcaseName}>
                    <span>{title}</span>
                    <ChevronDown size={20} aria-hidden="true" />
                  </span>
                </button>
              </h3>
            </li>
          );
        })}
        {current && (
          <li
            id="formacao-aberta"
            className={`theme-${current.formationId} ${styles.showcasePanel}`}
            style={panelOrder}
            aria-label={formationOf(current.formationId).title}
            onKeyDown={(event) => {
              if (event.key === "Escape") close();
            }}
          >
            <div className={styles.showcaseText}>
              <p className={styles.showcasePanelTitle}>{formationOf(current.formationId).title}</p>
              <p>{current.text}</p>
              <Link
                className="button"
                href={`/como-funciona?aba=jornadas#${themeAnchor(current.formationId)}`}
              >
                <span>
                  {content.action}
                  <span className="sr-only">: {formationOf(current.formationId).title}</span>
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            {current.facts.length > 0 && (
              <dl className={styles.showcaseFacts}>
                {current.facts.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd data-pending={!value || undefined}>{value || content.pending}</dd>
                  </div>
                ))}
              </dl>
            )}
            <button
              type="button"
              className={styles.showcaseClose}
              aria-label={`Fechar ${formationOf(current.formationId).title}`}
              onClick={close}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </li>
        )}
      </ul>
    </Section>
  );
}
