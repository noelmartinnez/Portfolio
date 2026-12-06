import { useRef } from "react";
import { useLazyVideo } from "../../hooks/useLazyVideo";

const pad = (n) => String(n).padStart(2, "0");

// Una «cámara» del muro CCTV: vídeo (o captura si aún no hay clip) con REC,
// identificador y marca de tiempo. El tile es un enlace a la web.
// `state` = "active" (bajo el cursor/foco), "dim" (hermano atenuado) o null.
// En táctil el primer toque solo activa la cámara (vídeo + «Visitar»); el segundo abre la web.
const CamTile = ({ clip, site, index, now, hasClip, state, onEnter, onLeave, kindLabel, visitLabel }) => {
  const videoRef = useRef(null);
  // Tipo del último puntero. Solo el foco de teclado (:focus-visible) activa:
  // el de un toque lo gestiona onClick.
  const pointerRef = useRef("mouse");
  // El clip solo corre bajo el cursor o con foco; en reposo se ve la captura fija.
  useLazyVideo(videoRef, hasClip ? clip.video : null, state === "active");
  const name = `${site.name} · ${kindLabel}`;
  const cls = ["cam", `is-${clip.kind}`, state === "active" && "is-active", state === "dim" && "is-dim"]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      className={cls}
      href={site.live_link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} · ${visitLabel}`}
      style={{ "--ar": clip.ar }}
      onPointerEnter={(event) => event.pointerType === "mouse" && onEnter()}
      onPointerLeave={(event) => event.pointerType === "mouse" && onLeave()}
      onPointerDown={(event) => {
        pointerRef.current = event.pointerType;
      }}
      onClick={(event) => {
        if (pointerRef.current === "mouse" || state === "active") return;
        event.preventDefault();
        onEnter();
      }}
      onFocus={(event) => event.currentTarget.matches(":focus-visible") && onEnter()}
      onBlur={onLeave}
    >
      {hasClip ? (
        <video ref={videoRef} muted loop playsInline preload="none" poster={clip.poster} aria-hidden="true" tabIndex={-1} />
      ) : (
        <img src={site.image} alt="" loading="lazy" />
      )}
      {/* Rótulos decorativos del monitor: texto generado por CSS (data-t) para que el
          nombre accesible del enlace coincida con el texto visible (nombre + «Visitar»). */}
      <span className="cam-rec" data-t="REC" aria-hidden="true">
        <i />
      </span>
      <span className="cam-id" data-t={`CAM-${pad(index + 1)} // REC//${pad(index + 1)}`} aria-hidden="true" />
      <span className="cam-name" aria-hidden="true">
        {name}
      </span>
      <span className="cam-ts" data-t={now} aria-hidden="true" />
      <span className="cam-cta" aria-hidden="true">
        {visitLabel}
      </span>
    </a>
  );
};

export default CamTile;
