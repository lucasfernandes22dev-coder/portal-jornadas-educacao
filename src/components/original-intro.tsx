import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  HeartHandshake,
  Layers3,
  Plus,
} from "lucide-react";
import { ThemeSeal } from "./theme-seal";
import { JourneyBrand } from "./journey-brand";
import { GefdpLogo } from "./brand-assets";

/** Abertura padrão, usada quando não há inscrições abertas, até o envio da imagem institucional. */
export function InstitutionalHero() {
  return (
      <section className="container hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="tiny-line" />
            EDUCAÇÃO SEM BARREIRAS
          </div>
          <h1>
            Aprender juntos.
            <br />
            Transformar
            <br />
            <span className="hero-highlight">a escola.</span>
          </h1>
          <p>
            Encontros que conectam educadores, fortalecem práticas e abrem
            caminhos para uma educação mais acolhedora, justa e sustentável.
          </p>
          <div className="button-row">
            <Link className="button" href="/eventos">
              <CalendarDays size={18} />
              Explorar eventos
            </Link>
            <Link className="button button-outline" href="/como-funciona">
              Conhecer as jornadas
            </Link>
          </div>
          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true">
              <BookOpen />
              <HeartHandshake />
              <Layers3 />
            </span>
            <span>Quatro jornadas. Um compromisso com a educação.</span>
          </div>
        </div>
        <div
          className="hero-visual"
          aria-label="Quatro temas das jornadas de educação"
        >
          <div className="visual-kicker">
            <JourneyBrand />
          </div>
          <div className="symbol-grid">
            <div className="symbol-tile">
              <ThemeSeal theme="paz" size={158} />
              <span>CONVIVER</span>
            </div>
            <div className="symbol-tile">
              <ThemeSeal theme="antirracista" size={158} />
              <span>RESPEITAR</span>
            </div>
            <div className="symbol-tile">
              <ThemeSeal theme="sustentavel" size={158} />
              <span>CUIDAR</span>
            </div>
            <div className="symbol-tile">
              <ThemeSeal theme="mulher" size={158} />
              <span>ACOLHER</span>
            </div>
          </div>
          <div className="visual-foot">
            <span>QUATRO JORNADAS. UMA EDUCAÇÃO SEM BARREIRAS.</span>
            <Plus size={20} />
          </div>
        </div>
      </section>
  );
}
export function InstitutionalStrip() {
  return (
      <div className="institutional">
        <div className="container institutional-inner">
          <span>
            Uma iniciativa de formação
            <br />
            <strong>para a comunidade escolar</strong>
          </span>
          <span className="institution-name">
            SEE-PB
            <span>
              Secretaria de Estado
              <br />
              da Educação da Paraíba
            </span>
          </span>
          <div className="institutional-brand">
            <span className="institutional-label">GEFDP</span>
            <GefdpLogo />
          </div>
        </div>
      </div>
  );
}
