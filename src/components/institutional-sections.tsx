import Image from "next/image";
import type { ReactNode } from "react";
import {
  byYear,
  filledSections,
  type InstitutionalContent,
  type SectionField,
} from "@/lib/institutional";

const paragraphs = (text: string) => <p className="institutional-text">{text}</p>;
const render: Record<SectionField, (content: InstitutionalContent) => ReactNode> = {
  about: (c) => paragraphs(c.about),
  history: (c) => paragraphs(c.history),
  audience: (c) => paragraphs(c.audience),
  objectives: (c) => (
    <ul className="institutional-list">
      {c.objectives.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  ),
  indicators: (c) => (
    <dl className="institutional-grid">
      {c.indicators.map((item) => (
        <div className="info-card" key={item.label}>
          <dt>{item.label}</dt>
          <dd>
            <strong>{item.value}</strong>
            <span className="small muted">Fonte: {item.source}</span>
          </dd>
        </div>
      ))}
    </dl>
  ),
  participation: (c) => (
    <div
      className="table-wrap"
      role="region"
      aria-label="Tabela de participação"
      tabIndex={0}
    >
      <table>
        <thead>
          <tr>
            <th scope="col">Ano</th>
            <th scope="col">Abrangência</th>
            <th scope="col">Nome</th>
            <th scope="col">Participantes</th>
          </tr>
        </thead>
        <tbody>
          {c.participation.map((row) => (
            <tr key={`${row.year}-${row.scope}-${row.name}`}>
              <td>{row.year}</td>
              <td>{row.scope}</td>
              <td>{row.name}</td>
              <td>{row.participants.toLocaleString("pt-BR")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
  evaluations: (c) => yearly(c.evaluations),
  editions: (c) => yearly(c.editions),
  materials: (c) => (
    <ul className="institutional-grid">
      {c.materials.map((item) => (
        <li className="info-card" key={item.href}>
          <strong>{item.title}</strong>
          {item.description && <p>{item.description}</p>}
          <a className="text-link" href={item.href} download>
            Baixar<span className="sr-only"> {item.title}</span>
          </a>
        </li>
      ))}
    </ul>
  ),
  photos: (c) =>
    byYear(c.photos).map(({ year, items }) => (
      <div key={year}>
        <p className="institutional-year">{year}</p>
        <ul className="institutional-grid">
          {items.map(({ src, alt, width, height }) => (
            <li key={src}>
              <Image
                className="institutional-photo"
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="(max-width:580px) calc(100vw - 36px), 380px"
              />
            </li>
          ))}
        </ul>
      </div>
    )),
  extra: (c) =>
    c.extra.map((item) => (
      <div key={item.title}>
        <p className="institutional-year">{item.title}</p>
        {paragraphs(item.text)}
      </div>
    )),
};
function yearly(items: InstitutionalContent["editions"]) {
  return byYear(items).map(({ year, items: entries }) => (
    <div key={year}>
      <p className="institutional-year">{year}</p>
      {entries.map((item) => (
        <div key={item.title}>
          <strong>{item.title}</strong>
          {paragraphs(item.summary)}
        </div>
      ))}
    </div>
  ));
}

/** Exibe somente os blocos com conteúdo fornecido; sem nenhum, não gera marcação. */
export function InstitutionalSections({
  content,
  heading: Heading = "h2",
  idPrefix = "",
}: {
  content: InstitutionalContent;
  heading?: "h2" | "h3";
  idPrefix?: string;
}) {
  return filledSections(content).map(({ id, field, label }) => (
    <section
      className="content-section"
      key={id}
      id={idPrefix + id}
      aria-labelledby={`${idPrefix}${id}-titulo`}
    >
      <Heading id={`${idPrefix}${id}-titulo`}>{label}</Heading>
      {render[field](content)}
    </section>
  ));
}
