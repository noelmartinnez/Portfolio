import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { HERO_VIDEO } from "../constants";
import { useInView } from "../hooks/useInView";
import { useIntroDone } from "../utils/intro";
import { useFontsReady } from "../utils/fonts";
import { gsap, useGSAP, ANY_MOTION } from "../utils/gsap";

// Con reduced-motion o ahorro de datos se muestra solo el póster, sin <video>.
const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  Boolean(navigator.connection?.saveData);

const Hero = () => {
  const { t, cvUrl } = useLanguage();
  const introDone = useIntroDone();
  // El hero no se pinta hasta tener las tipografías (evita el salto al cambiar de fuente).
  const fontsReady = useFontsReady();
  const ready = introDone && fontsReady;
  const { ref: sectionRef, inView } = useInView("0px");
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  // Si el vídeo no existe (o falla), el hero queda con el nombre de contorno + texto.
  const [hasMedia, setHasMedia] = useState(true);
  const [still] = useState(prefersStill);
  const hideMedia = () => setHasMedia(false);

  // El vídeo solo corre mientras el hero está en pantalla.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView) video.play().catch(() => {});
    else video.pause();
  }, [inView, hasMedia]);

  // Al salir del hero, el vídeo sube un poco más despacio que el scroll.
  useGSAP(
    () => {
      if (!stageRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(ANY_MOTION, () => {
        gsap.to(stageRef.current, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: sectionRef, dependencies: [hasMedia], revertOnUpdate: true }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      data-bg="paper"
      className={`hero${ready ? " is-ready" : ""}${fontsReady ? "" : " is-waiting"}`}
    >
      <p className="hero-name" aria-hidden="true">
        NOEL
      </p>

      {hasMedia && (
        <div ref={stageRef} className="hero-stage" aria-hidden="true">
          {still ? (
            <img className="hero-video" src={HERO_VIDEO.poster} alt="" onError={hideMedia} />
          ) : (
            <video
              ref={videoRef}
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={HERO_VIDEO.poster}
              tabIndex={-1}
              onError={hideMedia}
            >
              <source src={HERO_VIDEO.webm} type="video/webm" />
              <source src={HERO_VIDEO.mp4} type="video/mp4" onError={hideMedia} />
            </video>
          )}
        </div>
      )}

      <div className="hero-copy">
        <p className="eyebrow hero-label" data-in style={{ "--i": 0 }}>
          {t("hero.label")}
        </p>
        <h1 className="hero-title">
          <span className="hero-line display" data-in style={{ "--i": 1 }}>
            {t("hero.title1")}
          </span>
          <span className="hero-line serif-em" data-in style={{ "--i": 2 }}>
            {t("hero.title2")}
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

      <a className="hero-scroll" href="#about" data-in style={{ "--i": 5 }}>
        <span>{t("hero.scroll")}</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
};

export default Hero;
