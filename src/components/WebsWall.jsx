import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { webClipsBase } from "../constants";
import { useInView } from "../hooks/useInView";
import SectionLabel from "./fx/SectionLabel";
import SplitHeading from "./fx/SplitHeading";
import CamTile from "./fx/CamTile";

const pad = (n) => String(n).padStart(2, "0");
const stamp = () => new Date().toISOString().replace("T", " ").slice(0, 19) + "Z";

// ¿Existe el clip? En desarrollo un archivo ausente devuelve index.html con
// estado 200, por eso se comprueba el tipo de contenido y no solo `ok`.
const probe = (url) =>
  fetch(url, { method: "HEAD" })
    .then((res) => res.ok && (res.headers.get("content-type") || "").startsWith("video/"))
    .catch(() => false);

// Muro de vídeos tipo «surveillance» con las webs de cliente. Solo los clips de formato
// escritorio, en todas las pantallas (mientras no exista el clip, con la captura).
// Con ratón el clip corre al pasar por encima; en táctil, el primer toque lo activa
// (vídeo + «Visitar») y el segundo abre la web.
const CLIPS = webClipsBase.filter((clip) => clip.kind === "desktop");

const WebsWall = () => {
  const { t, data } = useLanguage();
  const { ref, inView, seen } = useInView("300px");
  const [now, setNow] = useState(stamp);
  const [active, setActive] = useState(null);
  const [available, setAvailable] = useState({});

  // Solo se comprueban los clips cuando la sección se acerca por primera vez.
  useEffect(() => {
    if (!seen) return undefined;
    let cancelled = false;
    Promise.all(CLIPS.map((clip) => probe(clip.video).then((ok) => [clip.id, ok]))).then((pairs) => {
      if (!cancelled) setAvailable(Object.fromEntries(pairs));
    });
    return () => {
      cancelled = true;
    };
  }, [seen]);

  // UN solo reloj para todos los tiles, activo solo con la sección en pantalla.
  useEffect(() => {
    if (!inView) return undefined;
    setNow(stamp());
    const timer = setInterval(() => setNow(stamp()), 1000);
    return () => clearInterval(timer);
  }, [inView]);

  // Táctil: tocar fuera de la cámara activa la desactiva.
  useEffect(() => {
    if (active === null) return undefined;
    const onDown = (event) => {
      if (event.pointerType === "mouse") return;
      if (!event.target.closest?.(".cam.is-active")) setActive(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [active]);

  const tiles = CLIPS.map((clip) => ({
    clip,
    site: data.freelance.find((item) => item.id === clip.site),
    has: Boolean(available[clip.id]),
  })).filter(({ site }) => site);

  const stateOf = (id) => (active === null ? null : active === id ? "active" : "dim");

  return (
    <section id="webs" ref={ref} data-bg="ink" className="webs">
      <div className="webs-top">
        <div>
          <SectionLabel index={4} label={t("sections.webs")} />
          <SplitHeading as="h2" text={t("webs.title")} className="display sec-title" />
        </div>
        <div className="webs-monitor" aria-hidden="true">
          <p>{t("webs.monitor")}</p>
          <p>
            <i className="webs-dot" />
            {t("webs.feeds").replaceAll("{n}", pad(tiles.length))}
          </p>
        </div>
      </div>

      <div className="wall">
        {tiles.map(({ clip, site, has }, index) => (
          <CamTile
            key={clip.id}
            clip={clip}
            site={site}
            index={index}
            now={now}
            hasClip={has}
            state={stateOf(clip.id)}
            onEnter={() => setActive(clip.id)}
            onLeave={() => setActive((current) => (current === clip.id ? null : current))}
            kindLabel={t(`webs.${clip.kind}`)}
            visitLabel={t("webs.visit")}
          />
        ))}
      </div>
    </section>
  );
};

export default WebsWall;
