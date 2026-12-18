"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, UserRound, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { JourneyBrand } from "./journey-brand";
import { GefdpLogo } from "./brand-assets";
import { usePortal } from "./portal-provider";
import { usePortalTheme } from "./portal-theme";
import { isInternal } from "@/lib/portal-theme";
import { ParticipantHeaderProfile } from "./participant-header-profile";
import profileStyles from "./participant-header-profile.module.css";
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { account, clearAccount, refresh } = usePortal();
  const { preference, choose } = usePortalTheme();
  // Na abertura da home o botão fica junto aos selos; formações e eventos têm cores próprias.
  const restorable = preference && !/^\/($|(formacoes|eventos)\/.)/.test(pathname);
  const profile = account && !account.mustChange ? account : null;
  const links = [
    { href: "/", label: "Início" },
    { href: "/#sobre", label: "Sobre o Portal" },
    { href: "/como-funciona", label: "Como Funciona" },
    { href: "/eventos", label: "Eventos" },
  ];
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <div
          className={`container header-inner${profile ? ` ${profileStyles.header}` : ""}`}
        >
          <Link href="/" className="header-logo">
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
            {!profile && (
              <Link
                href="/participante"
                className="button button-small"
                onClick={() => setOpen(false)}
              >
                <UserRound size={17} />
                Área do participante
              </Link>
            )}
          </nav>
          {profile && (
            <ParticipantHeaderProfile
              key={`${pathname}:${profile.id}`}
              name={profile.name}
              role={profile.role}
              onSignedOut={() => {
                clearAccount();
                void refresh();
              }}
              onNavigate={() => setOpen(false)}
            />
          )}
        </div>
      </header>
      <main
        id="conteudo"
        tabIndex={-1}
        // Áreas internas mantêm o padrão operacional; retirar para levar o tema até elas.
        data-portal-theme={isInternal(pathname) ? "institucional" : undefined}
      >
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
            <Link href="/eventos">Agenda de eventos</Link>
            <Link href="/participante">Participante · demonstração</Link>
            <Link href="/admin">Administração · demonstração</Link>
          </nav>
        </div>
        <div className="container footer-bottom">
          <span>2026 · Protótipo para validação institucional</span>
          {restorable && (
            <button type="button" className="footer-restore" onClick={() => choose()}>
              Restaurar cores institucionais
            </button>
          )}
          <span>Identidade visual em desenvolvimento. Sem dados oficiais.</span>
        </div>
      </footer>
    </>
  );
}
