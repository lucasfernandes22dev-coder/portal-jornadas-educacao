import Image from "next/image";
import type { FormationProfile } from "@/lib/formation-content";
import { StepIcon } from "../jornadas/step-icon";
import styles from "./formation-profile.module.css";

export function ObjectiveCards({ items }: { items: FormationProfile["objectives"]["items"] }) {
  return (
    <ul className={styles.objectives}>
      {items.map((item) => (
        <li key={item.title}>
          <span className={styles.icon}>
            <StepIcon name={item.icon} />
          </span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Com `photo`, a fotografia abre o cartão; sem ela, fica só o ícone, sem espaço reservado. */
export function PracticeCards({ items }: { items: FormationProfile["practices"]["items"] }) {
  return (
    <ul className={styles.practices}>
      {items.map(({ icon, title, text, photo }) => (
        <li key={title}>
          {photo && (
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 1100px) 50vw, 290px"
            />
          )}
          <div>
            <span className={styles.icon}>
              <StepIcon name={icon} />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
