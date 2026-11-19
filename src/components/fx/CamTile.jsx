import { useRef } from "react";
import { useLazyVideo } from "../../hooks/useLazyVideo";

const pad = (n) => String(n).padStart(2, "0");

// Una «cámara» del muro CCTV: vídeo (o captura si aún no hay clip) con capa de
// escaneo, REC, identificador, marca de tiempo y LED. El tile es un enlace a la web.
// `state` = "active" (bajo el cursor/foco), "dim" (hermano atenuado) o null.
const CamTile = ({ clip, site, index, now, hasClip, state, onEnter, onLeave, kindLabel, visitLabel }) => {
  const videoRef = useRef(null);
  useLazyVideo(videoRef, hasClip ? clip.video : null);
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
      onFocus={onEnter}
      onBlur={onLeave}
    >
      {hasClip ? (
        <video ref={videoRef} muted loop playsInline preload="none" poster={clip.poster} aria-hidden="true" tabIndex={-1} />
      ) : (
        <img src={site.image} alt="" loading="lazy" />
      )}
      <span className="cam-scan" aria-hidden="true" />
      <span className="cam-rec" aria-hidden="true">
        <i />
        REC
      </span>
      <span className="cam-id" aria-hidden="true">
        {`CAM-${pad(index + 1)} // REC//${pad(index + 1)}`}
      </span>
      <span className="cam-name" aria-hidden="true">
        {name}
      </span>
      <span className="cam-ts" aria-hidden="true">
        {now}
      </span>
      <span className="cam-led" aria-hidden="true" />
      <span className="cam-cta" aria-hidden="true">
        {visitLabel}
      </span>
    </a>
  );
};

export default CamTile;
