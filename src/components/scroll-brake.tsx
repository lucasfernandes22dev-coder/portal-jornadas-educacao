"use client";
import { useEffect } from "react";

/** Até que distância à frente, em fração da área visível, o centro da seção atrai a página. */
const REACH = 0.4;
/** Espera depois que a rolagem para, antes de deslizar. */
const DELAY = 90;

/**
 * Parada suave nas seções de `selector`: quando a rolagem com a roda do mouse termina e o centro
 * da próxima seção, no sentido da rolagem, está perto do meio da tela, a página desliza até ele.
 * Nunca puxa de volta nem trava: rolando sem parar, passa direto, e longe de uma seção fica onde
 * parou. Só reage à roda (toque e teclado seguem livres) e não age com movimento reduzido.
 *
 * Não usa `scroll-snap` do CSS: com seções longas, cada giro da roda voltava à seção anterior.
 */
export function ScrollBrake({ selector }: { selector: string }) {
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let wheel = false;
    let direction = 0;
    let lastY = window.scrollY;
    let gliding = false;
    let timer: number | undefined;

    const header = () =>
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-height")) || 0;

    const brake = () => {
      if (!wheel || calm.matches || !direction) return;
      wheel = false;
      const top = header();
      const view = window.innerHeight - top;
      const middle = top + view / 2;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // Posição de rolagem que põe o centro de cada seção no meio da área visível.
      const targets = [...document.querySelectorAll<HTMLElement>(selector)]
        .map((section) => {
          const box = section.getBoundingClientRect();
          return Math.min(max, Math.max(0, Math.round(y + box.top + box.height / 2 - middle)));
        })
        .filter((target) => {
          const ahead = (target - y) * direction;
          return ahead > 4 && ahead <= view * REACH;
        });
      if (!targets.length) return;
      const target = targets.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a));
      gliding = true;
      window.scrollTo({ top: target, behavior: "smooth" });
    };

    const settle = () => {
      window.clearTimeout(timer);
      if (gliding) {
        gliding = false;
        return;
      }
      timer = window.setTimeout(brake, DELAY);
    };
    const onWheel = () => {
      wheel = true;
      gliding = false;
      window.clearTimeout(timer);
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY && !gliding) direction = Math.sign(y - lastY);
      lastY = y;
      // Sem o evento scrollend, a rolagem é dada como terminada após uma pausa.
      if (!("onscrollend" in window)) settle();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", settle);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", settle);
    };
  }, [selector]);
  return null;
}
