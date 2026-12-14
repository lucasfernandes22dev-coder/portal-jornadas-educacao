"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  type ReactNode,
} from "react";
import type { PortalAction, PortalState } from "@/lib/types";
import type { AccountView } from "@/lib/account-types";
import { usePathname } from "next/navigation";
const PortalContext = createContext<{
  state: PortalState;
  dispatch: (action: PortalAction) => Promise<string | undefined>;
  account: AccountView | null;
  refresh: () => Promise<void>;
  clearAccount: () => void;
} | null>(null);
export function PortalProvider({
  children,
  initialData,
  initialAccount,
}: {
  children: ReactNode;
  initialData: PortalState;
  initialAccount: AccountView | null;
}) {
  const [state, setState] = useState<PortalState>(initialData);
  const [account, setAccount] = useState<AccountView | null>(initialAccount);
  const pathname = usePathname();
  const compact=pathname.startsWith("/admin/jornadas");
  // Somente a gestão legada precisa das inscrições detalhadas.
  const details=pathname.startsWith("/admin/eventos");
  const refreshVersion = useRef(0);
  const refresh = useCallback(async () => {
    const version = ++refreshVersion.current;
    try {
      // A gestão tem sua própria projeção resumida; não carregar o documento completo em paralelo.
      if(compact){
        const access=await fetch("/api/acesso",{cache:"no-store"});if(!access.ok)throw new Error("Não foi possível verificar a sessão.");
        const next=await access.json();if(version===refreshVersion.current)setAccount(next.account);return;
      }
      const [data, access] = await Promise.all([
        fetch(details ? "/api/portal?detalhes=1" : "/api/portal", { cache: "no-store" }),
        fetch("/api/acesso", { cache: "no-store" }),
      ]);
      if (!data.ok || !access.ok)
        throw new Error("Não foi possível atualizar os dados locais.");
      const [nextState, nextAccess] = await Promise.all([
        data.json(),
        access.json(),
      ]);
      if (version !== refreshVersion.current) return;
      setState(nextState);
      setAccount(nextAccess.account);
    } catch {
      if (version !== refreshVersion.current) return;
      setState((s) => ({
        ...s,
        notice:
          "Não foi possível atualizar os dados. Verifique o servidor local e recarregue.",
      }));
    }
  }, [compact, details]);
  useEffect(() => {
    if(pathname.startsWith("/admin/jornadas"))return;
    let active = true;
    void Promise.resolve().then(() => {
      if (active) return refresh();
    });
    return () => {
      active = false;
    };
  }, [refresh, pathname]);
  useEffect(() => {
    const onFocus = () => {
      void refresh();
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [refresh]);
  async function dispatch(action: PortalAction) {
    try {
      const response = await fetch("/api/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(action),
      });
      const result = await response.json();
      if (!response.ok) {
        setState((s) => ({ ...s, notice: result.error }));
        return result.error as string;
      }
      setState({ ...result.state, notice: result.notice });
      return undefined;
    } catch {
      const message = "Não foi possível salvar. Tente novamente.";
      setState((s) => ({ ...s, notice: message }));
      return message;
    }
  }
  return (
    <PortalContext.Provider
      value={{
        state,
        dispatch,
        account,
        refresh,
        clearAccount: () => {
          // Respostas anteriores ao logout não devem restaurar a apresentação da conta.
          refreshVersion.current++;
          setAccount(null);
        },
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}
export function usePortal() {
  const value = useContext(PortalContext);
  if (!value) throw new Error("PortalProvider ausente.");
  return value;
}
