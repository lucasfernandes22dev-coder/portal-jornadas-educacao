"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { formationIds, formationOf } from "@/data/formations";
import { byYear } from "@/lib/institutional";
import type { JornadasContent, Photo } from "@/lib/jornadas-content";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

const origin = (photo: Photo) =>
  [photo.year, photo.formationId && formationOf(photo.formationId).title]
    .filter(Boolean)
    .join(" · ");

/** Oculta sem fotografias. Sem reprodução automática; a galeria completa carrega ao abrir. */
export function JourneyGallery({ content }: { content: JornadasContent["gallery"] }) {
  const { photos } = content;
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [theme, setTheme] = useState("");
  const [enlarged, setEnlarged] = useState<Photo>();
  const dialog = useRef<HTMLDialogElement>(null);
  if (!photos.length) return null;
  const total = photos.length;
  const at = (step: number) => (index + step + total) % total;
  const current = photos[index];
  const themes = formationIds.filter((id) => photos.some((p) => p.formationId === id));
  const enlarge = (photo: Photo) => {
    setEnlarged(photo);
    dialog.current?.showModal();
  };
  // Com duas fotografias, somente a próxima aparece ao lado.
  const side = (step: -1 | 1) => {
    if (total < (step === 1 ? 2 : 3)) return <span />;
    const { src, width, height } = photos[at(step)];
    return (
      <Image
        className={styles.sidePhoto}
        src={src}
        alt=""
        width={width}
        height={height}
        sizes="260px"
      />
    );
  };
  return (
    <Section id="galeria" heading={content} tone="soft">
      <div
        role="group"
        aria-roledescription="carrossel"
        aria-label="Fotografias das jornadas"
        onKeyDown={(event) => {
          const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
          if (!step || total < 2) return;
          event.preventDefault();
          setIndex(at(step));
        }}
      >
        <div className={styles.carousel}>
          {side(-1)}
          <button
            type="button"
            className={styles.mainPhoto}
            onClick={() => enlarge(current)}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="(max-width: 800px) calc(100vw - 36px), 620px"
            />
            <span className="sr-only">. Ampliar fotografia</span>
          </button>
          {side(1)}
        </div>
        <div className={styles.caption} aria-live="polite">
          <h3 className={styles.display}>{current.title}</h3>
          {current.description && <p>{current.description}</p>}
          <p className="small">{origin(current)}</p>
        </div>
        {total > 1 && (
          <div className={styles.carouselControls}>
            <button
              type="button"
              className="icon-button"
              aria-label="Fotografia anterior"
              onClick={() => setIndex(at(-1))}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <div className={styles.position}>
              <span>
                {index + 1} de {total}
              </span>
              <span className={styles.barTrack} aria-hidden="true">
                <span style={{ width: `${((index + 1) / total) * 100}%` }} />
              </span>
            </div>
            <button
              type="button"
              className="icon-button"
              aria-label="Próxima fotografia"
              onClick={() => setIndex(at(1))}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <div className={styles.galleryToggle}>
        <button
          type="button"
          className="button button-outline"
          aria-expanded={expanded}
          aria-controls="galeria-completa"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Fechar galeria completa" : "Ver galeria completa"}
        </button>
      </div>
      <div id="galeria-completa" hidden={!expanded}>
        {expanded && (
          <>
            {themes.length > 1 && (
              <label className={styles.galleryFilter}>
                Temática
                <select value={theme} onChange={(event) => setTheme(event.target.value)}>
                  <option value="">Todas</option>
                  {themes.map((id) => (
                    <option key={id} value={id}>
                      {formationOf(id).title}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {byYear(photos.filter((p) => !theme || p.formationId === theme)).map(
              (group) => (
                <div key={group.year}>
                  <h3 className={styles.galleryYear}>{group.year}</h3>
                  <ul className={styles.galleryGrid}>
                    {group.items.map((photo) => (
                      <li key={photo.src}>
                        <button type="button" onClick={() => enlarge(photo)}>
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            sizes="(max-width: 580px) 50vw, 280px"
                          />
                          <span>{photo.title}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}
          </>
        )}
      </div>
      <dialog
        ref={dialog}
        className={styles.enlarged}
        aria-label="Fotografia ampliada"
        onClose={() => setEnlarged(undefined)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {enlarged && (
          <figure>
            <button
              type="button"
              className="icon-button"
              aria-label="Fechar fotografia"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} aria-hidden="true" />
            </button>
            <Image
              src={enlarged.src}
              alt={enlarged.alt}
              width={enlarged.width}
              height={enlarged.height}
              sizes="90vw"
            />
            <figcaption>
              <strong>{enlarged.title}</strong> · {origin(enlarged)}
            </figcaption>
          </figure>
        )}
      </dialog>
    </Section>
  );
}
