import { useMemo, useRef } from "react";
import { gsap, useGSAP, ANY_MOTION } from "../../utils/gsap";

// Párrafo que pasa de tenue y borroso a nítido palabra a palabra, ligado al
// scroll. Recibe los mismos tokens { text, bold? } que `about.paragraph`.
// Las palabras animadas van en aria-hidden y el texto plano en sr-only.
const toWords = (tokens) =>
  tokens.flatMap((token, tokenIndex) =>
    token.text.split(/(\s+)/).map((chunk, i) => {
      const key = `${tokenIndex}-${i}`;
      if (!chunk) return null;
      if (/^\s+$/.test(chunk)) return " ";
      const word = (
        <span key={key} className="scrub-w">
          {chunk}
        </span>
      );
      return token.bold ? <strong key={key}>{word}</strong> : word;
    })
  );

const ScrubText = ({ tokens, as: Tag = "p", className = "" }) => {
  const ref = useRef(null);
  const words = useMemo(() => toWords(tokens), [tokens]);
  const plain = tokens.map((token) => token.text).join("");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Con reduced-motion no se entra aquí y el texto se queda normal.
      mm.add(ANY_MOTION, () => {
        // Con scrub se usa fromTo y no reveal(): reveal() es para entradas `once`
        // que se disparan una vez; aquí el progreso sigue al scroll en ambos sentidos.
        // Empieza al asomar el párrafo y termina en cuanto su FINAL entra en pantalla
        // (con un margen del 10 %): si se ve entero, se ve nítido entero. Antes las
        // últimas palabras seguían borrosas con el párrafo ya a la vista.
        // Desenfoque suave (2.5px): con más, el texto se ve sucio en vez de enfocarse.
        gsap.fromTo(
          ref.current.querySelectorAll(".scrub-w"),
          { opacity: 0.15, filter: "blur(2.5px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            ease: "power1.out",
            duration: 0.6,
            stagger: 0.025,
            scrollTrigger: { trigger: ref.current, start: "top 100%", end: "bottom 90%", scrub: 0.3 },
          }
        );
      });
    },
    { scope: ref, dependencies: [plain], revertOnUpdate: true }
  );

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">{words}</span>
    </Tag>
  );
};

export default ScrubText;
