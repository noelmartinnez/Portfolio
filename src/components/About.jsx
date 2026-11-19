import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { socials } from "../constants";
import { gsap, useGSAP, ANY_MOTION, reveal } from "../utils/gsap";
import SectionLabel from "./fx/SectionLabel";
import SplitHeading from "./fx/SplitHeading";
import FlipCard from "./fx/FlipCard";

const About = () => {
  const { t, cvUrl } = useLanguage();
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

  const facts = [
    { label: t("about.facts.education"), value: t("about.facts.educationValue") },
    { label: t("about.facts.role"), value: t("about.facts.roleValue") },
    { label: t("about.facts.languages"), value: t("about.facts.languagesValue") },
  ];

  return (
    <section id="about" ref={root} data-bg="paper" className="about">
      <div className="about-inner">
        <SectionLabel index={1} label={t("sections.about")} />

        <div className="about-grid">
          <div className="about-left">
            <SplitHeading as="h2" text={t("about.title")} className="display about-title" />
            <p className="about-text" data-rv>
              {t("about.paragraph").map((token, index) =>
                token.bold ? <strong key={index}>{token.text}</strong> : <span key={index}>{token.text}</span>
              )}
            </p>
            <div className="about-actions" data-rv>
              <a className="btn btn-ink" href={cvUrl} target="_blank" rel="noopener noreferrer">
                {t("hero.ctaCv")} <span aria-hidden="true">↓</span>
              </a>
              <a className="pill" href={socials.github} target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a className="pill" href={socials.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div data-rv>
            <FlipCard />
          </div>

          <aside className="about-right" data-rv>
            <p className="eyebrow">{t("about.factsTitle")}</p>
            <dl className="about-facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div>
                <dt>{t("about.facts.email")}</dt>
                <dd>
                  <a href={`mailto:${socials.email}`} className="about-mail">
                    {socials.email}
                  </a>
                </dd>
              </div>
            </dl>
            <blockquote className="about-quote">
              <SplitHeading as="p" text={t("about.quoteTitle")} className="about-quote-title" />
              <p className="about-quote-lead">{t("about.quoteLead")}</p>
            </blockquote>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
