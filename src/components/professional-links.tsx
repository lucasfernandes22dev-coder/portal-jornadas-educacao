"use client";
import { useState } from "react";
import { institutions, representativeOptions } from "@/data/demo";
import type { ProfessionalLink, AccountView } from "@/lib/account-types";
import { InstitutionFields } from "./institution-fields";
import { postJson } from "@/lib/api-client";
export type LinkInput = Omit<ProfessionalLink, "personId">;
export function blankLink(): LinkInput {
  return {
    id: "",
    enrollment: "",
    gre: institutions[0].gre,
    city: institutions[0].cities[0].name,
    school: institutions[0].cities[0].schools[0],
    representative: representativeOptions[0],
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
      <legend>Vínculos profissionais de exemplo</legend>
      {links.map((link, index) => (
        <div className="link-editor" key={index}>
          <h3>Vínculo {index + 1}</h3>
          <div className="form-grid">
            <label>
              Matrícula do vínculo {index + 1}
              <input
                required
                inputMode="numeric"
                pattern="[0-9]{1,20}"
                maxLength={20}
                value={link.enrollment}
                onChange={(e) => update(index, { enrollment: e.target.value })}
              />
            </label>
            <label>
              Representação do vínculo {index + 1}
              <select
                value={link.representative}
                onChange={(e) =>
                  update(index, { representative: e.target.value })
                }
              >
                {representativeOptions.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <InstitutionFields
              value={link}
              onChange={(v) => update(index, v)}
            />
          </div>
          <button
            type="button"
            className="text-link"
            disabled={links.length === 1}
            onClick={() => onChange(links.filter((_, i) => i !== index))}
          >
            Remover vínculo {index + 1}
          </button>
        </div>
      ))}
      <button
        className="button button-outline"
        type="button"
        disabled={links.length >= 10}
        onClick={() => onChange([...links, blankLink()])}
      >
        Adicionar vínculo
      </button>
    </fieldset>
  );
}
export function ProfessionalLinks({ account }: { account: AccountView }) {
  const [links, setLinks] = useState<LinkInput[]>(account.links);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  return (
    <div className="form-card">
      <h2>Meus vínculos profissionais</h2>
      <p>
        Uma pessoa pode ter várias matrículas. Mudanças não alteram o vínculo
        guardado nas inscrições anteriores.
      </p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setPending(true);
          setError("");
          setNotice("");
          try {
            const result = await postJson("/api/acesso", {
              action: "links",
              links,
            });
            setLinks(result.account.links);
            setNotice("Vínculos atualizados na base local.");
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setPending(false);
          }
        }}
      >
        <LinksFields links={links} onChange={setLinks} />
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        {notice && <p role="status">{notice}</p>}
        <button className="button" disabled={pending}>
          {pending ? "Salvando…" : "Salvar vínculos"}
        </button>
      </form>
    </div>
  );
}
