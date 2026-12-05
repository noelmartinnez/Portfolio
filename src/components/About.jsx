import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { gsap, useGSAP, ANY_MOTION, reveal } from "../utils/gsap";
import CornerMarks from "./fx/CornerMarks";
import ScrubText from "./fx/ScrubText";
import SectionLabel from "./fx/SectionLabel";
import SplitHeading from "./fx/SplitHeading";
import StatCounter from "./fx/StatCounter";

const About = () => {
  const { t } = useLanguage();
  const root = useRef(null);

  // Entrada escalonada al llegar a la sección (estado inicial fijado con reveal()).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(ANY_MOTION, () => {
        reveal(
          root.current.querySelectorAll("[data-rv]"),
          { y: 36, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, ease: "power4.out", stagger: 0.1 },
          { trigger: root.current.querySelector(".about-grid"), start: "top 85%" }
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} data-bg="paper" className="about">
      <div className="about-inner">
        <SectionLabel index={1} label={t("sections.about")} />

        <div className="about-grid">
          <div className="about-left">
            <SplitHeading as="h2" text={t("about.title")} className="display about-title" />
            {/* Sin data-rv: el párrafo ya se anima con el scroll (ScrubText). */}
            <ScrubText tokens={t("about.paragraph")} className="about-text" />
          </div>

          <div className="about-stats" data-rv>
            <h3 className="about-block-title">{t("about.statsTitle")}</h3>
            <div className="about-stats-grid">
              {t("about.stats").map((stat) => (
                <StatCounter key={stat.label} {...stat} />
              ))}
            </div>
          </div>

          <aside className="about-right" data-rv>
            <CornerMarks />
            <h3 className="about-block-title">{t("about.factsTitle")}</h3>
            {/* Cada dato admite varias líneas (p. ej. un idioma por línea) con un subtítulo. */}
            <dl className="about-facts">
              {t("about.factsList").map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>
                    {fact.lines.map((line) => (
                      <span key={line.text} className="about-fact-line">
                        <span className="about-fact-main">
                          {fact.live && <i className="live-dot" aria-hidden="true" />}
                          {line.text}
                        </span>
                        {line.sub && <span className="about-fact-sub">{line.sub}</span>}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
