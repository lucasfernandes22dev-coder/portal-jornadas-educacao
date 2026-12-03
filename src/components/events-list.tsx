"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { DEMO_TODAY, institutions, themes } from "@/data/demo";
import { EventCard } from "./event-card";
import { usePortal } from "./portal-provider";
import { Breadcrumb, EmptyState, PageHeading } from "./ui";
export function EventsList() {
  const params = useSearchParams();
  const { state } = usePortal();
  const [theme, setTheme] = useState(params.get("formacao") || "");
  const [period, setPeriod] = useState(params.get("periodo") || "proximos");
  const [query, setQuery] = useState("");
  const [modality, setModality] = useState("");
  const [gre, setGre] = useState("");
  const [city, setCity] = useState("");
  const [school, setSchool] = useState("");
  const cities = institutions.find((g) => g.gre === gre)?.cities || [];
  const schools = cities.find((c) => c.name === city)?.schools || [];
  const events = state.events
    .filter(
      (e) =>
        (!theme || e.themeId === theme) &&
        (!modality || e.modality === modality) &&
        (!gre || e.gre === gre) &&
        (!city || e.city === city) &&
        (!school || e.school === school) &&
        (period === "todos" ||
          (period === "anteriores"
            ? e.date < DEMO_TODAY
            : e.date >= DEMO_TODAY)) &&
        `${e.title} ${e.description}`
          .toLocaleLowerCase("pt-BR")
          .includes(query.toLocaleLowerCase("pt-BR")),
    )
    .sort((a, b) => a.date.localeCompare(b.date));
  function clear() {
    setTheme("");
    setPeriod("todos");
    setQuery("");
    setModality("");
    setGre("");
    setCity("");
    setSchool("");
  }
  return (
    <div className="container page-content">
      <Breadcrumb current="Eventos" />
      <PageHeading
        eyebrow="AGENDA FORMATIVA"
        title="Encontre sua próxima jornada."
      >
        <p>
          Escolha uma temática e descubra os encontros. Todos os eventos e
          vínculos institucionais abaixo são fictícios. Data de referência:
          01/12/2026.
        </p>
      </PageHeading>
      <div className="filter-panel">
        <div className="filter-grid">
          <label className="search-field">
            Buscar evento
            <span>
              <Search size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Título ou assunto"
              />
            </span>
          </label>
          <label>
            Formação
            <select value={theme} onChange={(e) => setTheme(e.target.value)}>
              <option value="">Todas as formações</option>
              {themes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Modalidade
            <select
              value={modality}
              onChange={(e) => setModality(e.target.value)}
            >
              <option value="">Todas</option>
              <option>Presencial</option>
              <option>Online</option>
            </select>
          </label>
          <label>
            Período
            <select value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option value="proximos">Próximos eventos</option>
              <option value="anteriores">Eventos anteriores</option>
              <option value="todos">Todos os eventos</option>
            </select>
          </label>
        </div>
        <div className="filter-grid institution-filters">
          <label>
            GRE de exemplo
            <select
              value={gre}
              onChange={(e) => {
                setGre(e.target.value);
                setCity("");
                setSchool("");
              }}
            >
              <option value="">Todas as GREs</option>
              {institutions.map((g) => (
                <option key={g.gre}>{g.gre}</option>
              ))}
            </select>
          </label>
          <label>
            Município fictício
            <select
              disabled={!gre}
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setSchool("");
              }}
            >
              <option value="">Todos os municípios</option>
              {cities.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
          </label>
          <label>
            Escola de exemplo
            <select
              disabled={!city}
              value={school}
              onChange={(e) => setSchool(e.target.value)}
            >
              <option value="">Todas as escolas</option>
              {schools.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button className="button button-outline" onClick={clear}>
            Limpar filtros
          </button>
        </div>
      </div>
      <p role="status" className="muted results-count">
        {events.length}{" "}
        {events.length === 1 ? "evento encontrado" : "eventos encontrados"}
      </p>
      {events.length ? (
        <div className="event-grid">
          {events.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      ) : (
        <EmptyState title="Nenhum encontro por aqui.">
          Experimente outra busca ou limpe os filtros para explorar toda a
          agenda.
        </EmptyState>
      )}
    </div>
  );
}
