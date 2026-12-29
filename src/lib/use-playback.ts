import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
export const reducedMotion = () => window.matchMedia(motionQuery).matches;
const watchMotion = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/** Se o sistema pede movimento reduzido: a passagem automática começa parada. */
export const useReducedMotion = () =>
  useSyncExternalStore(watchMotion, reducedMotion, () => false);

/** Se o elemento está na tela e a aba, à vista; fora disso, nada deve avançar sozinho. */
export function useOnScreen(root: RefObject<Element | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver((entries) => {
      // Mudanças rápidas chegam juntas, em ordem: só a última vale.
      onScreen = entries[entries.length - 1].isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [root]);
  return visible;
}
