"use client";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid, Pause, Play, X } from "lucide-react";
import type { Picture } from "@/lib/jornadas-content";
import styles from "./jornadas-institutional.module.css";

/** Tempo de cada foto na posição principal. */
const INTERVAL = 5000;

const motionQuery = "(prefers-reduced-motion: reduce)";
const reducedMotion = () => window.matchMedia(motionQuery).matches;
const watchMotion = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/**
 * Foto principal com as demais em miniatura, avançando sozinha. A troca automática para com o
 * cursor ou o foco sobre o carrossel, fora da tela, com a aba oculta ou pelo botão Pausar, e
 * começa parada quando o sistema pede movimento reduzido. Só a foto atual, a anterior (que
 * esmaece) e a próxima (pré-carregada) ficam montadas. Nas telas largas, a anterior e a próxima
 * aparecem esmaecidas nas laterais. Ver galeria abre todas em grade para escolher a foto em destaque.
 */
export function TrajectoryCarousel({ photos }: { photos: Picture[] }) {
  const total = photos.length;
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number>();
  // Sem escolha da pessoa, reproduz, exceto com movimento reduzido.
  const [choice, setChoice] = useState<boolean>();
  const calm = useSyncExternalStore(watchMotion, reducedMotion, () => false);
  const playing = choice ?? !calm;
  const [held, setHeld] = useState({ hover: false, focus: false });
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const picker = useRef<HTMLDialogElement>(null);
  const [picking, setPicking] = useState(false);
  const running =
    playing && visible && !picking && !held.hover && !held.focus && total > 1;

  const openPicker = () => {
    setPicking(true);
    picker.current?.showModal();
  };

  const go = (target: number) => {
    const next = (target + total) % total;
    if (next === index) return;
    setPrevious(index);
    setIndex(next);
  };

  // Fora da tela ou com a aba oculta, não avança.
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setPrevious(index);
      setIndex((index + 1) % total);
    }, INTERVAL);
    return () => window.clearTimeout(timer);
  }, [running, index, total]);

  // Centraliza a miniatura ativa rolando só a faixa, nunca a página.
  useEffect(() => {
    const list = strip.current;
    const thumb = list?.children[index] as HTMLElement | undefined;
    if (!list || !thumb || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: thumb.offsetLeft - (list.clientWidth - thumb.offsetWidth) / 2,
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  }, [index]);

  if (!total) return null;
  const mounted = new Set([previous, index, (index + 1) % total]);
  const current = photos[index];
  // Anterior e próxima nas laterais, só para o mouse: as setas já atendem teclado e leitores.
  const side = (step: -1 | 1) => {
    if (total < (step === 1 ? 2 : 3)) return <span />;
    const photo = photos[(index + step + total) % total];
    return (
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className={`${styles.side} ${step < 0 ? styles.sideBefore : styles.sideAfter}`}
        onClick={() => go(index + step)}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt=""
          fill
          sizes="620px"
          placeholder={photo.blurDataURL ? "blur" : "empty"}
          blurDataURL={photo.blurDataURL}
        />
      </button>
    );
  };

  return (
    <div
      ref={root}
      className={styles.trajectory}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Fotos da Jornada Formativa"
      onMouseEnter={() => setHeld((h) => ({ ...h, hover: true }))}
      onMouseLeave={() => setHeld((h) => ({ ...h, hover: false }))}
      onFocus={() => setHeld((h) => ({ ...h, focus: true }))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setHeld((h) => ({ ...h, focus: false }));
      }}
      onKeyDown={(event) => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        // Dentro da galeria, as setas não trocam a foto por trás.
        if (!step || total < 2 || picking) return;
        event.preventDefault();
        go(index + step);
      }}
    >
      <div className={styles.trajectoryRow}>
      {side(-1)}
      <div className={styles.stage}>
        {photos.map((photo, i) =>
          mounted.has(i) ? (
            <Image
              key={photo.src}
              className={styles.stageLayer}
              data-active={i === index}
              src={photo.src}
              alt={i === index ? photo.alt : ""}
              aria-hidden={i === index ? undefined : true}
              fill
              quality={90}
              sizes="(max-width: 1096px) 100vw, 1000px"
              placeholder={photo.blurDataURL ? "blur" : "empty"}
              blurDataURL={photo.blurDataURL}
            />
          ) : null,
        )}
        {total > 1 && (
          <>
            <button
              type="button"
              className={`${styles.stageArrow} ${styles.stagePrev}`}
              aria-label="Foto anterior"
              onClick={() => go(index - 1)}
            >
              <ChevronLeft size={26} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`${styles.stageArrow} ${styles.stageNext}`}
              aria-label="Próxima foto"
              onClick={() => go(index + 1)}
            >
              <ChevronRight size={26} aria-hidden="true" />
            </button>
            <div className={styles.stageBar}>
              <span className={styles.stageCount} aria-hidden="true">
                <strong>{String(index + 1).padStart(2, "0")}</strong> /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <div className={styles.stageActions}>
                <button
                  type="button"
                  className={styles.stagePlay}
                  aria-haspopup="dialog"
                  onClick={openPicker}
                >
                  <LayoutGrid size={16} aria-hidden="true" />
                  Ver galeria
                </button>
                <button
                  type="button"
                  className={styles.stagePlay}
                  onClick={() => setChoice(!playing)}
                >
                  {playing ? (
                    <Pause size={16} aria-hidden="true" />
                  ) : (
                    <Play size={16} aria-hidden="true" />
                  )}
                  {playing ? "Pausar" : "Reproduzir"}
                </button>
              </div>
            </div>
            <span className={styles.stageProgress} aria-hidden="true">
              {running && <span key={index} style={{ animationDuration: `${INTERVAL}ms` }} />}
            </span>
          </>
        )}
      </div>
      {side(1)}
      </div>
      <p className="sr-only" aria-live={running ? "off" : "polite"} aria-atomic="true">
        Foto {index + 1} de {total}: {current.alt}
      </p>
      {total > 1 && (
        <ul ref={strip} className={styles.thumbs}>
          {photos.map((photo, i) => (
            <li key={photo.src}>
              <button
                type="button"
                aria-label={`Mostrar foto ${i + 1} de ${total}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
              >
                <Image
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  sizes="128px"
                  placeholder={photo.blurDataURL ? "blur" : "empty"}
                  blurDataURL={photo.blurDataURL}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
      <dialog
        ref={picker}
        className={styles.photoPicker}
        aria-labelledby="galeria-trajetoria-titulo"
        onClose={() => setPicking(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <header>
          <h2 id="galeria-trajetoria-titulo" className={styles.display}>
            Galeria de fotos
          </h2>
          <button
            type="button"
            className="icon-button"
            aria-label="Fechar galeria"
            onClick={() => picker.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <p>Escolha uma foto para ver em tamanho maior.</p>
        {/* As imagens da grade só carregam quando a galeria é aberta. */}
        {picking && (
          <ul>
            {photos.map((photo, i) => (
              <li key={photo.src}>
                <button
                  type="button"
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => {
                    go(i);
                    picker.current?.close();
                  }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 580px) 45vw, 240px"
                    placeholder={photo.blurDataURL ? "blur" : "empty"}
                    blurDataURL={photo.blurDataURL}
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </dialog>
    </div>
  );
}
