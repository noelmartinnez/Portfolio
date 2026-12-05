import { useEffect } from "react";

// Con reduced-motion o ahorro de datos no se carga ningún vídeo: solo el póster.
const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  Boolean(navigator.connection?.saveData);

// Carga perezosa de un <video>: no pide nada hasta acercarse al viewport
// (IntersectionObserver, 200 px de margen) y solo se reproduce mientras `active`
// sea true (ratón encima o foco). En reposo, y al salir de pantalla o con la
// pestaña oculta, vuelve al primer fotograma, que coincide con el póster: así el
// muro se queda quieto y no distrae. Idempotente bajo StrictMode.
export const useLazyVideo = (ref, src, active = true) => {
  useEffect(() => {
    const video = ref.current;
    if (!video || !src || prefersStill()) return undefined;

    let visible = false;
    const sync = () => {
      if (visible && !video.getAttribute("src")) video.src = src;
      if (visible && active && !document.hidden) {
        video.play().catch(() => {});
      } else if (!video.paused || video.currentTime > 0) {
        video.pause();
        video.currentTime = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "200px" }
    );
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [ref, src, active]);
};
