"use client";
import type { ProfessionalLink } from "@/lib/account-types";
export type LinkInput = Omit<ProfessionalLink, "personId">;
export function blankLink(): LinkInput {
  return {
    id: "",
    enrollment: "",
    inep: "",
    function: "",
    curricular: "",
    gre: "",
    city: "",
    school: "",
    representative: "",
  };
}
export function LinksFields({
  links,
  onChange,
}: {
  links: LinkInput[];
  onChange: (links: LinkInput[]) => void;
}) {
  function update(index: number, patch: Partial<LinkInput>) {
    onChange(links.map((l, i) => (i === index ? { ...l, ...patch } : l)));
  }
  return (
    <fieldset>
      <legend>Vínculos profissionais</legend>
      {links.map((link, index) => (
        <div className="link-editor" key={index}>
          <h3>Vínculo {index + 1}</h3>
          <div className="form-grid">
            <label>
              Matrícula do vínculo {index + 1}
              <input
                inputMode="numeric"
                pattern="[0-9]{1,20}"
                maxLength={20}
                value={link.enrollment}
                onChange={(e) => update(index, { enrollment: e.target.value })}
              />
            </label>
            <label>
              Código INEP do vínculo {index + 1}
              {!link.id && " *"}
              <input
                required={!link.id}
                inputMode="numeric"
                pattern="[0-9]{8}"
                maxLength={8}
                value={link.inep || ""}
                onChange={(e) => update(index, { inep: e.target.value })}
              />
            </label>
            {(
              [
                ["gre", "GRE"],
                ["city", "Município"],
                ["school", "Escola"],
                ["function", "Função"],
                ["curricular", "Componente curricular"],
                ["representative", "Representação"],
              ] as const
            ).map(([key, label]) => (
              <label key={key}>
                {label} do vínculo {index + 1}
                <input
                  maxLength={160}
                  value={link[key] || ""}
                  onChange={(e) => update(index, { [key]: e.target.value })}
                />
              </label>
            ))}
          </div>
          <button
            type="button"
            className="text-link"
            disabled={links.length === 1 || !!link.id}
            onClick={() => onChange(links.filter((_, i) => i !== index))}
          >
            Remover vínculo {index + 1}
          </button>
        </div>
      ))}
      <button
        className="button button-outline"
        type="button"
        disabled={links.length >= 50}
        onClick={() => onChange([...links, blankLink()])}
      >
        Adicionar vínculo
      </button>
    </fieldset>
  );
}
