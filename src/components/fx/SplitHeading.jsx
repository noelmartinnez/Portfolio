import React, { useMemo, useRef } from "react";
import { gsap, useGSAP, ANY_MOTION, reveal } from "../../utils/gsap";

// Divide el texto en palabras enmascaradas y las hace subir una a una al entrar
// en pantalla. Los tramos entre *asteriscos* (o la última palabra con
// `accentLast`) se pintan en el color de acento.
const parseWords = (text, accentLast) => {
  const words = [];
  String(text)
    .split("*")
    .forEach((segment, i) =>
      segment
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => words.push({ text: word, em: i % 2 === 1 }))
    );

  if (accentLast && words.length && !words.some((w) => w.em)) {
    words[words.length - 1].em = true;
  }
  return words;
};

const SplitHeading = ({ as: Tag = "h2", text, className = "", accentLast = false, delay = 0 }) => {
  const ref = useRef(null);
  const playedRef = useRef(false);
  const words = useMemo(() => parseWords(text, accentLast), [text, accentLast]);
  const plain = words.map((w) => w.text).join(" ");

  useGSAP(
    () => {
      // Si el título ya se animó y solo cambia el texto (idioma), aparece tal cual.
      if (playedRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(ANY_MOTION, () => {
        const el = ref.current;
        // La máscara (overflow: hidden) solo existe mientras dura la animación:
        // si se queda, recorta el borde de las palabras con letter-spacing negativo.
        el.dataset.masked = "";
        reveal(
          el.querySelectorAll(".sw-i"),
          { yPercent: 130, rotate: 4 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1,
            delay,
            ease: "power4.out",
            stagger: 0.07,
            onStart: () => {
              playedRef.current = true;
            },
            onComplete: () => {
              delete el.dataset.masked;
            },
          },
          { trigger: el, start: "top 88%" }
        );
        return () => {
          delete el.dataset.masked;
        };
      });
    },
    { scope: ref, dependencies: [plain], revertOnUpdate: true }
  );

  return (
    <Tag ref={ref} className={`split ${className}`}>
      <span className="sr-only">{plain}</span>
      {words.map((word, i) => (
        // La clave lleva el texto completo: «Noel.» es igual en ES y EN y React
        // reutilizaba el nodo, que se quedaba con el estado inicial de GSAP (oculto).
        <React.Fragment key={`${plain}:${i}`}>
          <span className="sw" aria-hidden="true">
            <span className={`sw-i${word.em ? " sw-em" : ""}`}>{word.text}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </Tag>
  );
};

export default SplitHeading;
