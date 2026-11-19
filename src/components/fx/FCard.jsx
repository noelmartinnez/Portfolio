import { useState } from "react";
import { useMediaQuery } from "../../hooks/useResponsive";
import { TOUCH } from "../../utils/gsap";

// Pares de gradiente (capa base clara / capa oscura que se desvela) en la paleta
// hueso / negro / grises.
const TONES = [
  ["#ffffff", "#f4f2ee", "#0d0d0d", "#3a3a3a"],
  ["#ffffff", "#e9e6e0", "#0d0d0d", "#2a2a2a"],
  ["#fbfaf8", "#e9e6e0", "#1a1a1a", "#3a3a3a"],
  ["#ffffff", "#f0eee9", "#0d0d0d", "#3a3a3a"],
];

// Flecha de enlace externo. Un SVG en el color del texto en lugar del carácter
// "↗", que iOS pinta como emoji.
export const LinkArrow = () => (
  <svg
    viewBox="0 0 24 24"
    width="0.8em"
    height="0.8em"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{ display: "inline-block", verticalAlign: "-0.05em", marginLeft: "0.3em" }}
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

// Tarjeta del sistema .fcard: capa base + capa que se desvela en hover,
// título, brillo que sigue al cursor y pie de tarjeta (enlazado si hay href).
const FCard = ({
  index = 0,
  size = "",
  sub,
  big,
  art,
  image,
  imageAlt = "",
  reveal,
  caption,
  captionEnd,
  href,
  linkEnd = false,
  shot = false,
  plain = false,
}) => {
  const [b0, b1, r0, r1] = TONES[index % TONES.length];
  // `plain`: solo la imagen, con el nombre y el enlace en el pie (como la
  // tarjeta de la universidad). Sin capa lila, sin texto encima y sin "+".
  // Sin enlace ni descripción que desvelar, la tarjeta es solo informativa:
  // no reacciona al ratón (ni brillo, ni "+", ni elevación) ni recibe foco.
  const interactive = !plain && Boolean(href || reveal);
  // La descripción solo se abre con el "+" (que girado hace de "X"); el
  // enlace queda en el pie. En táctil, tocar la tarjeta también la abre.
  const touch = useMediaQuery(TOUCH);
  const [open, setOpen] = useState(false);
  const hasReveal = !plain && Boolean(reveal);
  const toggle = () => setOpen((v) => !v);

  const Media = href && !hasReveal && !plain ? "a" : "div";
  const mediaProps = Media === "a"
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : hasReveal && touch
    ? { onClick: toggle }
    : {};

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <article className={`fcard ${size}${shot ? " is-shot" : ""}${interactive ? "" : " is-inert"}${plain ? " is-plain" : ""}${open ? " is-open" : ""}`} style={{ "--b0": b0, "--b1": b1, "--r0": r0, "--r1": r1 }}>
      <Media
        className={`fcard-media${image ? " has-image" : ""}`}
        onPointerMove={interactive ? handlePointerMove : undefined}
        draggable={false}
        {...mediaProps}
      >
        {image && <img src={image} alt={imageAlt} loading="lazy" draggable={false} className="fcard-img" />}
        <div className="fcard-layer fcard-base" />
        {art && (
          <span className="fcard-art" aria-hidden="true">
            {art}
          </span>
        )}
        {reveal && !plain && (
          <div className="fcard-layer fcard-reveal">
            <div className="fcard-reveal-body">{reveal}</div>
          </div>
        )}
        <span className="fcard-sheen" aria-hidden="true" />
        <span className="fcard-glow" aria-hidden="true" />
        {!plain && (
          <div className="fcard-inner">
            {sub && <div className="sub">{sub}</div>}
            <div className="big">{big}</div>
          </div>
        )}
        {hasReveal ? (
          <button
            type="button"
            className="fcard-plus"
            aria-expanded={open}
            aria-label={typeof big === "string" ? big : undefined}
            onClick={(event) => {
              event.stopPropagation();
              toggle();
            }}
          >
            +
          </button>
        ) : (
          interactive && (
            <span className="fcard-plus" aria-hidden="true">
              +
            </span>
          )
        )}
      </Media>

      {(caption || captionEnd) &&
        (href ? (
          <div className="fcard-caption">
            {linkEnd ? (
              <span className="t">{caption}</span>
            ) : (
              <a className="t is-link" href={href} target="_blank" rel="noopener noreferrer">
                {caption}
              </a>
            )}
            {linkEnd ? (
              <a className="y is-link" href={href} target="_blank" rel="noopener noreferrer">
                {captionEnd}
              </a>
            ) : (
              <span className="y">{captionEnd}</span>
            )}
          </div>
        ) : (
          <div className="fcard-caption">
            <span className="t">{caption}</span>
            <span className="y">{captionEnd}</span>
          </div>
        ))}
    </article>
  );
};

export default FCard;
