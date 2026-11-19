import { useEffect, useState } from "react";

// Estado de la intro: una vez por sesión. Se marca como vista AL TERMINAR (no al
// empezar) para que React StrictMode, que monta los efectos dos veces en
// desarrollo, no la salte antes de verla.
const SEEN = "portfolio:intro-seen";
const EVENT = "portfolio:intro-done";

const wasSeen = () => {
  try {
    return sessionStorage.getItem(SEEN) === "1";
  } catch {
    return false;
  }
};

export const shouldSkipIntro = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  wasSeen() ||
  new URLSearchParams(window.location.search).has("nointro");

// Se decide al cargar el módulo, antes del primer render: así el Hero ya sabe
// si debe animar su entrada o mostrarse directamente.
if (typeof window !== "undefined" && shouldSkipIntro()) window.__introDone = true;

export const finishIntro = () => {
  try {
    sessionStorage.setItem(SEEN, "1");
  } catch {
    /* sin almacenamiento: la intro volverá a verse al recargar */
  }
  window.__introDone = true;
  window.dispatchEvent(new Event(EVENT));
};

// true cuando la intro ha terminado (o no se va a mostrar).
export const useIntroDone = () => {
  const [done, setDone] = useState(() => Boolean(window.__introDone));
  useEffect(() => {
    if (window.__introDone) {
      setDone(true);
      return undefined;
    }
    const onDone = () => setDone(true);
    window.addEventListener(EVENT, onDone);
    return () => window.removeEventListener(EVENT, onDone);
  }, []);
  return done;
};
