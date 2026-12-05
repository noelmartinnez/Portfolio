import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useIntroDone } from "../utils/intro";
import { useFontsReady } from "../utils/fonts";
import { gsap, useGSAP, DESKTOP_MOTION } from "../utils/gsap";
import FlipCard from "./fx/FlipCard";
import HeroField from "./fx/HeroField";

// Cómo partiría un tokenizador BPE (cl100k_base) cada línea del título. Una palabra
// que no esté aquí se muestra como un solo token.
const TOKENS = {
  Backend: [["Back", 7282], ["end", 408]],
  "Engineer.": [["Engine", 30758], ["er", 261], [".", 13]],
};

// Tras la entrada, el título se tokeniza una vez solo para que se vea que se puede.
const DEMO_DELAY = 1400;
const DEMO_LENGTH = 2600;

const Hero = () => {
  const { t, cvUrl } = useLanguage();
  const introDone = useIntroDone();
  // El hero no se pinta hasta tener las tipografías (evita el salto al cambiar de fuente).
  const fontsReady = useFontsReady();
  const ready = introDone && fontsReady;
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [tokens, setTokens] = useState(false);
  const touchedRef = useRef(false);

  useEffect(() => {
    if (!ready || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let off;
    const on = setTimeout(() => {
      if (touchedRef.current) return;
      setTokens(true);
      off = setTimeout(() => !touchedRef.current && setTokens(false), DEMO_LENGTH);
    }, DEMO_DELAY);
    return () => {
      clearTimeout(on);
      clearTimeout(off);
    };
  }, [ready]);

  const showTokens = (value) => {
    touchedRef.current = true;
    setTokens(value);
  };

  let k = 0;
  const tokenize = (word) =>
    (TOKENS[word] || [[word, null]]).map(([text, id]) => (
      <span key={k} className="tok" style={{ "--k": k++ }}>
        {id !== null && (
          <span className="tok-id" aria-hidden="true">
            #{id}
          </span>
        )}
        {text}
      </span>
    ));

  // Al salir del hero, la tarjeta sube un poco más despacio que el scroll (solo escritorio:
  // en móvil va en flujo y el parallax la descuadra).
  useGSAP(
    () => {
      if (!stageRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        gsap.to(stageRef.current, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: sectionRef, revertOnUpdate: true }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      data-bg="paper"
      className={`hero${ready ? " is-ready" : ""}${fontsReady ? "" : " is-waiting"}`}
    >
      <HeroField sectionRef={sectionRef} />

      <div className="hero-copy">
        {/* Al pasar el ratón (o tocarlo) el título se parte en tokens, como lo vería un LLM. */}
        <h1
          className={`hero-title${tokens ? " is-tok" : ""}`}
          onPointerEnter={(e) => e.pointerType === "mouse" && showTokens(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && showTokens(false)}
          onClick={() => showTokens(!tokens)}
        >
          <span className="hero-line display" data-in style={{ "--i": 1 }}>
            {tokenize(t("hero.title1"))}
          </span>
          <span className="hero-line serif-em" data-in style={{ "--i": 2 }}>
            {tokenize(t("hero.title2"))}
          </span>
          <span className="hero-tokens" aria-hidden="true">
            → {t("hero.tokens")} · cl100k_base
          </span>
        </h1>
        <p className="hero-role" data-in style={{ "--i": 3 }}>
          {t("hero.role")}
        </p>
        <div className="hero-cta" data-in style={{ "--i": 4 }}>
          <a className="btn btn-ink" href="#projects">
            {t("hero.ctaProjects")}
          </a>
          <a className="btn btn-line" href="#contact">
            {t("hero.ctaTalk")}
          </a>
          <a className="btn btn-line" href={cvUrl} target="_blank" rel="noopener noreferrer">
            {t("hero.ctaCv")} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div ref={stageRef} className="hero-visual" data-in style={{ "--i": 4 }}>
        {/* NOEL de pie sobre el canto de la tarjeta (en móvil, tumbado debajo). */}
        <p className="hero-name" aria-hidden="true">
          NOEL
        </p>
        <FlipCard />
      </div>

    </section>
  );
};

export default Hero;
