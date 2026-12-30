import styles from "./journey-waves.module.css";

/**
 * Ondas da Arte 1 da Jornada Formativa; preenchem o elemento pai, que precisa ser posicionado.
 * Acompanham o tema, a não ser com `original`, que mantém as cores da própria arte.
 */
export function JourneyWaves({ original = false }: { original?: boolean }) {
  return (
    <svg
      className={styles.waves}
      data-portal-theme={original ? "institucional" : undefined}
      viewBox="0 0 1308 924"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 0H906C925 60 935 90 941 110C1000 330 1100 450 1192 543C1260 610 1290 690 1308 762V924H0Z" />
      <path d="M0 0H458C470 45 480 80 487 110C530 350 720 560 772 809C780 850 790 890 800 924H0Z" />
      <path d="M0 367C30 435 65 500 115 545C200 620 260 690 285 809C292 850 300 890 308 924H0Z" />
    </svg>
  );
}
