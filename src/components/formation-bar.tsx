"use client";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import type { Formation } from "@/data/formations";
import { formatDate } from "@/lib/domain";
import { registrationHref } from "@/lib/return-path";
import type { PortalEvent } from "@/lib/types";
import { usePortal } from "./portal-provider";

/** Cabeçalho da formação: acompanha a rolagem com os atalhos da página e a inscrição. */
export function FormationBar({
  formation,
  sections,
  open,
  soonLabel,
}: {
  formation: Formation;
  sections: { id: string; label: string }[];
  open: PortalEvent[];
  soonLabel?: string;
}) {
  return (
    <div className="formation-bar">
      <div className="container formation-bar-inner">
        <strong className="formation-bar-name">{formation.short}</strong>
        <nav aria-label="Seções da formação">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </nav>
        <RegistrationAction open={open} soonLabel={soonLabel} />
      </div>
    </div>
  );
}

/** Inscrever-se, com escolha entre várias edições abertas, ou `soonLabel`. `listId` é único na página. */
export function RegistrationAction({
  open,
  listId = "edicoes-abertas",
  soonLabel = "Em breve",
}: {
  open: PortalEvent[];
  listId?: string;
  soonLabel?: string;
}) {
  const { account } = usePortal();
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  if (!open.length) return <span className="formation-soon">{soonLabel}</span>;
  if (open.length === 1)
    return (
      <Link
        className="button button-small"
        href={registrationHref(open[0].id, account)}
      >
        Inscrever-se
      </Link>
    );
  return (
    <div
      className="formation-editions"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !expanded) return;
        setExpanded(false);
        trigger.current?.focus();
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="button button-small"
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setExpanded(!expanded)}
      >
        Inscrever-se
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <div id={listId} hidden={!expanded}>
        <p className="small">Escolha a edição</p>
        <ul>
          {open.map((event) => (
            <li key={event.id}>
              <Link href={registrationHref(event.id, account)}>
                <strong>{event.title}</strong>
                <span className="small">
                  {formatDate(event.date)} · {event.modality}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
