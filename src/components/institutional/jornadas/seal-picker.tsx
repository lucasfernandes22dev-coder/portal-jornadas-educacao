"use client";
import { Check } from "lucide-react";
import { usePortalTheme } from "@/components/portal-theme";
import { ThemeSeal } from "@/components/theme-seal";
import { formationOf, type FormationId } from "@/data/formations";
import styles from "./seal-picker.module.css";

/** Selos oficiais como botões: cada um aplica ao portal as cores da sua jornada. */
export function SealPicker({ themes }: { themes: FormationId[] }) {
  const { preference, choose, cycling } = usePortalTheme();
  return (
    <div className={styles.picker}>
      <div className={styles.seals} role="group" aria-label="Cores do portal por jornada">
        {themes.map((id) => (
          <button
            key={id}
            type="button"
            className={`${styles.seal} theme-${id}`}
            aria-pressed={preference === id}
            onClick={() => choose(preference === id ? undefined : id)}
          >
            <span className={styles.ring} aria-hidden="true" />
            <ThemeSeal theme={id} size={150} />
            <span className={styles.check} aria-hidden="true">
              <Check size={16} strokeWidth={3} />
            </span>
            {/* Nome acessível do botão e, ao passar o cursor ou focar, o balão visível. */}
            <span className={styles.tooltip}>{formationOf(id).title}</span>
          </button>
        ))}
      </div>
      <div className={styles.hint}>
        <p>Selecione uma jornada e explore suas cores.</p>
        {preference && (
          <button type="button" className="text-link" onClick={() => choose()}>
            Restaurar cores institucionais
          </button>
        )}
        {/* As cores alternam sozinhas até a pessoa escolher um selo ou parar aqui. */}
        {cycling && (
          <button type="button" className="text-link" onClick={() => choose()}>
            Parar troca de cores
          </button>
        )}
      </div>
    </div>
  );
}