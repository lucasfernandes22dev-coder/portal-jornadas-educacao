"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { postJson } from "@/lib/api-client";
import type { Role } from "@/lib/account-types";
import { isStaffRole, roleLabels, staffNavigation } from "@/lib/permissions";
import styles from "./participant-header-profile.module.css";

const participantShortcuts = [
  ["/participante/perfil", "Meus dados"],
  ["/participante/inscricoes", "Minhas inscrições"],
  ["/participante/certificados", "Meus certificados"],
];

export function ParticipantHeaderProfile({
  name,
  onNavigate,
  onSignedOut,
  role = "participante",
}: {
  name: string;
  onNavigate: () => void;
  onSignedOut: () => void;
  role?: Role;
}) {
  const shortcuts =
    isStaffRole(role)
      ? staffNavigation(role).map((item) => [item.href, item.profileLabel])
      : participantShortcuts;
  const router = useRouter();
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const shortName =
    parts.length > 1 ? `${parts[0]} ${parts.at(-1)}` : parts[0] || "";
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        setOpen(false);
    };
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function actions() {
    return Array.from(
      navigation.current?.querySelectorAll<HTMLElement>(
        'a, button:not([aria-disabled="true"])',
      ) || [],
    );
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    if (!open && !["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    if (!open) {
      onNavigate();
      setOpen(true);
      requestAnimationFrame(() => {
        const items = actions();
        (event.key === "ArrowUp" ? items.at(-1) : items[0])?.focus();
      });
      return;
    }
    const items = actions();
    const index = items.indexOf(document.activeElement as HTMLElement);
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? items.length - 1
          : event.key === "ArrowDown"
            ? (index + 1) % items.length
            : index <= 0
              ? items.length - 1
              : index - 1;
    items[next]?.focus();
  }

  async function logout() {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await postJson("/api/acesso", { action: "logout" });
      onSignedOut();
      setOpen(false);
      onNavigate();
      router.replace("/");
      router.refresh();
    } catch {
      setError("Não foi possível sair. Tente novamente.");
      setPending(false);
    }
  }

  return (
    <div
      ref={root}
      className={styles.profile}
      onKeyDown={keyboard}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        aria-label={
          shortName ? `Perfil de ${shortName}${isStaffRole(role) ? ` ${roleLabels[role]}` : ""}` : "Perfil da conta"
        }
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          onNavigate();
          setOpen(!open);
        }}
      >
        <span className={styles.avatar} aria-hidden="true">
          <UserRound size={20} />
        </span>
        <span className={styles.label}>
          <span className={styles.shortName}>{shortName}</span>{" "}
          {isStaffRole(role) && <small>{roleLabels[role]}</small>}
        </span>
        <ChevronDown size={16} aria-hidden="true" className={styles.chevron} />
      </button>
      {open && (
        <div id={panelId} className={styles.panel}>
          <div className={styles.identity}>
            <strong>{name}</strong>
            <span>{roleLabels[role]}</span>
          </div>
          <nav
            ref={navigation}
            aria-label="Menu do perfil"
            className={styles.actions}
          >
            {shortcuts.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => {
                  setOpen(false);
                  onNavigate();
                }}
              >
                {label}
              </Link>
            ))}
            <button
              type="button"
              aria-disabled={pending}
              onClick={() => void logout()}
            >
              <LogOut size={17} aria-hidden="true" />
              {pending ? "Saindo…" : "Sair"}
            </button>
          </nav>
          {error && (
            <p role="alert" className="error-message">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
