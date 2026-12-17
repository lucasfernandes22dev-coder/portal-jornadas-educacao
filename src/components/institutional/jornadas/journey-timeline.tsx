"use client";
import Image from "next/image";
import { useState } from "react";
import { publishedMilestones, type JornadasContent } from "@/lib/jornadas-content";
import { nextTab } from "@/lib/tabs";
import { IndicatorCards } from "./journey-indicators";
import { Section } from "./section";
import styles from "./jornadas-institutional.module.css";

export function JourneyTimeline({ content }: { content: JornadasContent["timeline"] }) {
  const milestones = publishedMilestones(content.items);
  const [selected, setSelected] = useState(milestones[0]?.year);
  if (!milestones.length) return null;
  return (
    <Section id="trajetoria" heading={content} tone="purple">
      <div className={styles.years} role="tablist" aria-label="Anos da trajetória">
        {milestones.map(({ year, title }, index) => (
          <button
            key={year}
            type="button"
            role="tab"
            id={`ano-${year}`}
            aria-controls={`marco-${year}`}
            aria-selected={year === selected}
            tabIndex={year === selected ? 0 : -1}
            onClick={() => setSelected(year)}
            onKeyDown={(event) => {
              const next = nextTab(event.key, index, milestones.length);
              if (next === undefined) return;
              event.preventDefault();
              setSelected(milestones[next].year);
              document.getElementById(`ano-${milestones[next].year}`)?.focus();
            }}
          >
            <span className={styles.yearNumber}>{year}</span> <span>{title}</span>
          </button>
        ))}
      </div>
      {milestones.map((item) => (
        <div
          key={item.year}
          role="tabpanel"
          id={`marco-${item.year}`}
          aria-labelledby={`ano-${item.year}`}
          tabIndex={0}
          hidden={item.year !== selected}
          className={styles.milestone}
        >
          <p className={styles.milestoneYear} aria-hidden="true">
            {item.year}
          </p>
          <div>
            <h3 className={styles.display}>{item.title}</h3>
            <p>{item.text}</p>
            {item.details?.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {!!item.indicators?.length && <IndicatorCards items={item.indicators} />}
            {!!item.photos?.length && (
              <ul className={styles.milestonePhotos}>
                {item.photos.map((photo) => (
                  <li key={photo.src}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 580px) calc(100vw - 84px), 280px"
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </Section>
  );
}
