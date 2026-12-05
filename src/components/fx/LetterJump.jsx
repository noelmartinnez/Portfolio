import { Fragment, useMemo, useRef } from "react";
import { gsap, useGSAP, ANY_MOTION, reveal } from "../../utils/gsap";

// Como SplitHeading (admite *acento*), pero cada palabra se divide en letras que
// saltan al pasar el ratón. Sin máscara overflow:hidden: recortaría el salto.
const parseWords = (text) => {
  const words = [];
  String(text)
    .split("*")
    .forEach((segment, i) =>
      segment
        .split(/\s+/)
        .filter(Boolean)
        .forEach((word) => words.push({ text: word, em: i % 2 === 1 }))
    );
  return words;
};

const LetterJump = ({ as: Tag = "h2", text, className = "" }) => {
  const ref = useRef(null);
  const playedRef = useRef(false);
  const words = useMemo(() => parseWords(text), [text]);
  const plain = words.map((w) => w.text).join(" ");

  useGSAP(
    () => {
      // Si ya entró y solo cambia el texto (idioma), aparece tal cual.
      if (playedRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(ANY_MOTION, () => {
        reveal(
          ref.current.querySelectorAll(".lj-w"),
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power4.out",
            stagger: 0.08,
            onStart: () => {
              playedRef.current = true;
            },
          },
          { trigger: ref.current, start: "top 88%" }
        );
      });
    },
    { scope: ref, dependencies: [plain], revertOnUpdate: true }
  );

  return (
    <Tag ref={ref} className={`lj ${className}`} aria-label={plain}>
      {words.map((word, i) => (
        // Clave con el texto completo: al cambiar de idioma no se reutilizan nodos animados.
        <Fragment key={`${plain}:${i}`}>
          <span className={`lj-w${word.em ? " serif-em" : ""}`} aria-hidden="true">
            {[...word.text].map((char, j) => (
              <span className="lj-c" key={j}>
                {char}
              </span>
            ))}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
};

export default LetterJump;
