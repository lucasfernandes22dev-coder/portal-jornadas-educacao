"use client";
import { memo, useEffect, useRef, useState, type PointerEvent } from "react";
import map from "@/data/institutional/mapa-municipios.json";
import { formatNumber } from "@/lib/jornadas-content";
import { sharesGre, type Municipality } from "@/lib/reach-map";
import { useOnScreen, useReducedMotion } from "@/lib/use-playback";
import styles from "./reach-map.module.css";

/** Tempo de cada município na passagem automática. */
const INTERVAL = 2500;

const municipalities: Municipality[] = map.municipalities;
const total = municipalities.reduce((sum, item) => sum + item.schools, 0);
/** Passagem automática: dos municípios com mais escolas aos com menos; empate por nome. */
const sequence = [...municipalities].sort((a, b) => b.schools - a.schools);

/** Fica fora das mudanças de destaque: são 223 desenhos. */
const Shapes = memo(function Shapes() {
  return municipalities.map((item) => <path key={item.id} d={item.path} data-id={item.id} />);
});

const idFrom = (event: PointerEvent<SVGSVGElement>) =>
  (event.target as Element).getAttribute("data-id") ?? "";

/**
 * Total de escolas, silhueta do estado e o município da vez, que passam sozinhos. As três partes
 * são posicionadas pela grade da seção (reach-map.module.css).
 * A passagem espera com o cursor sobre um município, fora da tela ou com a aba oculta; um toque
 * ou clique leva ao município e ela segue dali. Com movimento reduzido, fica parada. O desenho
 * fica oculto para leitores de tela, que recebem o total e o município mostrado.
 */
export function ReachExplorer() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState("");
  const calm = useReducedMotion();
  const root = useRef<SVGSVGElement>(null);
  const visible = useOnScreen(root);
  const running = !calm && visible && !hovered;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % sequence.length), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [running, index]);

  const active = sequence.find((item) => item.id === hovered) ?? sequence[index];

  return (
    <>
      <p className={styles.total}>
        <strong>{formatNumber(total)}</strong> escolas em {municipalities.length} municípios
      </p>
      <svg
        ref={root}
        className={styles.map}
        viewBox={`-150 -150 ${map.width + 300} ${map.height + 300}`}
        aria-hidden="true"
        focusable="false"
        onPointerMove={(event) => setHovered(idFrom(event))}
        onPointerLeave={() => setHovered("")}
        onPointerDown={(event) => {
          const target = sequence.findIndex((item) => item.id === idFrom(event));
          if (target >= 0) setIndex(target);
        }}
      >
        <Shapes />
        <g key={active.id} className={styles.active}>
          <path
            className={styles.gre}
            d={municipalities
              .filter((item) => item !== active && sharesGre(item, active))
              .map((item) => item.path)
              .join("")}
          />
          <path className={styles.city} d={active.path} />
        </g>
      </svg>
      <div key={active.id} className={styles.figure}>
        <p className="eyebrow">{active.gre}</p>
        <h3>{active.name}</h3>
        <p className={styles.value}>{formatNumber(active.schools)}</p>
        <p className={styles.unit}>{active.schools === 1 ? "escola" : "escolas"}</p>
      </div>
    </>
  );
}
