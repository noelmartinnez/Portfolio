import { useEffect } from "react";

// Con reduced-motion o ahorro de datos no se carga ningún vídeo: solo el póster.
const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  Boolean(navigator.connection?.saveData);

// Carga perezosa de un <video>: no pide nada hasta acercarse al viewport
// (IntersectionObserver, 200 px de margen), lo pausa al salir de pantalla y
// cuando la pestaña se oculta. Idempotente bajo StrictMode.
export const useLazyVideo = (ref, src) => {
  useEffect(() => {
    const video = ref.current;
    if (!video || !src || prefersStill()) return undefined;

    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) {
        if (!video.getAttribute("src")) video.src = src;
        video.play().catch(() => {});
      } else {
        video.pause();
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
  }, [ref, src]);
};
