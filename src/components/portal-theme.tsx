"use client";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { FormationId } from "@/data/formations";
import { openEvents } from "@/lib/highlights";
import {
  cycleThemes,
  cycleTiming,
  portalThemeStyle,
  resolvePortalTheme,
  themeCookie,
  type PortalTheme,
} from "@/lib/portal-theme";
import type { PortalEvent } from "@/lib/types";
import { usePortal } from "./portal-provider";

const ThemeContext = createContext<{
  theme: PortalTheme;
  preference?: FormationId;
  /** Sem argumento, volta às cores institucionais. Qualquer escolha encerra a troca automática. */
  choose: (id?: FormationId) => void;
  /** Troca automática de cores em andamento na home. */
  cycling: boolean;
  /** Eventos com inscrições abertas e a posição do exibido na abertura da home. */
  open: PortalEvent[];
  index: number;
  show: (eventId: string) => void;
} | null>(null);

/** Cookie de sessão: sem validade, termina ao fechar o navegador. */
function savePreference(id?: FormationId) {
  document.cookie = `${themeCookie}=${id ?? ""}; Path=/; SameSite=Lax${id ? "" : "; Max-Age=0"}`;
}

const motionQuery = "(prefers-reduced-motion: reduce)";
const watchMotion = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/**
 * Aplica a identidade visual a todo o portal. Tema e evento exibido são calculados na
 * renderização, igual no servidor e no navegador: a página já chega com as cores certas.
 *
 * Na home sem inscrições abertas e sem escolha nos selos, as cores alternam sozinhas entre a
 * institucional e cada jornada (`cycleThemes`). Para ao escolher um selo, ao restaurar as cores
 * ou com movimento reduzido. A troca não é guardada no cookie.
 */
export function PortalThemeProvider({
  initialPreference,
  children,
}: {
  initialPreference?: FormationId;
  children: ReactNode;
}) {
  const { state } = usePortal();
  const pathname = usePathname();
  const [preference, setPreference] = useState(initialPreference);
  const [shown, setShown] = useState("");
  // Passos pares: institucional; ímpares: a próxima jornada de cycleThemes.
  const [step, setStep] = useState(0);
  const journey = step % 2 ? cycleThemes[((step - 1) / 2) % cycleThemes.length] : undefined;
  const [touched, setTouched] = useState(false);
  const calm = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(motionQuery).matches,
    // No servidor, sem troca: a página chega na cor institucional.
    () => true,
  );
  const open = openEvents(state.events, state.registrations);
  const cycling =
    pathname === "/" && !open.length && !preference && !touched && !calm && !!cycleThemes.length;
  const index = Math.max(
    0,
    open.findIndex((event) => event.id === shown),
  );
  const eventId = /^\/eventos\/([^/]+)/.exec(pathname)?.[1];
  const theme = resolvePortalTheme({
    pathname,
    preference: preference ?? (cycling ? journey : undefined),
    highlighted: open[index]?.themeId,
    event: eventId && state.events.find((event) => event.id === eventId)?.themeId || undefined,
  });

  // Institucional → jornada → institucional → próxima jornada…
  useEffect(() => {
    if (!cycling) return;
    const timer = window.setTimeout(
      () => setStep(step + 1),
      step % 2 ? cycleTiming.journey : cycleTiming.institutional,
    );
    return () => window.clearTimeout(timer);
  }, [cycling, step]);

  function choose(id?: FormationId) {
    setTouched(true);
    setPreference(id);
    savePreference(id);
  }
  return (
    <ThemeContext.Provider
      value={{ theme, preference, choose, cycling, open, index, show: setShown }}
    >
      <div className="portal-theme" data-portal-theme={theme} style={portalThemeStyle(theme)}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
export function usePortalTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("PortalThemeProvider ausente.");
  return value;
}
