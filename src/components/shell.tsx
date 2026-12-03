"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, UserRound, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { JourneyBrand } from "./journey-brand";
import { GefdpLogo } from "./brand-assets";
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/", label: "Início" },
    { href: "/formacoes", label: "Formações" },
    { href: "/eventos", label: "Eventos" },
    { href: "/#sobre", label: "Sobre o portal" },
  ];
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="demo-bar">
        PROTÓTIPO LOCAL{" "}
        <span>
          Dados fictícios · contas locais de teste · sem publicação institucional
        </span>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand">
            <JourneyBrand />
            <span className="sr-only"> — início do portal</span>
          </Link>
          <button
            className="icon-button mobile-toggle"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-principal"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="menu-principal"
            aria-label="Navegação principal"
            className={open ? "main-nav is-open" : "main-nav"}
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/participante"
              className="button button-small"
              onClick={() => setOpen(false)}
            >
              <UserRound size={17} />
              Área do participante
            </Link>
          </nav>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <div className="container footer-top">
          <div>
            <Link href="/" className="brand">
              <JourneyBrand />
              <span className="sr-only"> — início do portal</span>
            </Link>
            <p>Aprender juntos. Transformar a escola.</p>
            <div className="footer-signature">
              <GefdpLogo />
            </div>
            <p className="small">
              Secretaria de Estado da Educação da Paraíba
              <br />
              Gerência Executiva de Formação e Desenvolvimento
              <br />
              dos Profissionais da Educação · GEFDP
            </p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <Link href="/formacoes">Nossas formações</Link>
            <Link href="/eventos">Agenda de eventos</Link>
            <Link href="/participante">Participante · demonstração</Link>
            <Link href="/admin">Administração · demonstração</Link>
          </nav>
        </div>
        <div className="container footer-bottom">
          <span>2026 · Protótipo para validação institucional</span>
          <span>Identidade visual em desenvolvimento. Sem dados oficiais.</span>
        </div>
      </footer>
    </>
  );
}
