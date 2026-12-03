"use client";
import { institutions } from "@/data/demo";
export type InstitutionValue = { gre: string; city: string; school: string };
export function InstitutionFields({
  value,
  onChange,
}: {
  value: InstitutionValue;
  onChange: (value: InstitutionValue) => void;
}) {
  const cities = institutions.find((g) => g.gre === value.gre)?.cities || [];
  const schools = cities.find((c) => c.name === value.city)?.schools || [];
  return (
    <>
      <label>
        GRE de exemplo *
        <select
          required
          value={value.gre}
          onChange={(e) =>
            onChange({ gre: e.target.value, city: "", school: "" })
          }
        >
          <option value="">Selecione a GRE</option>
          {institutions.map((g) => (
            <option key={g.gre}>{g.gre}</option>
          ))}
        </select>
      </label>
      <label>
        Município fictício *
        <select
          required
          disabled={!value.gre}
          value={value.city}
          onChange={(e) =>
            onChange({ ...value, city: e.target.value, school: "" })
          }
        >
          <option value="">Selecione o município</option>
          {cities.map((c) => (
            <option key={c.name}>{c.name}</option>
          ))}
        </select>
      </label>
      <label>
        Escola de exemplo *
        <select
          required
          disabled={!value.city}
          value={value.school}
          onChange={(e) => onChange({ ...value, school: e.target.value })}
        >
          <option value="">Selecione a escola</option>
          {schools.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
    </>
  );
}
