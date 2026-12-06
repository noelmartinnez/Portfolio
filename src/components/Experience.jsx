import { useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { gsap, useGSAP, ScrollTrigger, DESKTOP_MOTION, COMPACT_MOTION, reveal } from "../utils/gsap";
import SectionLabel from "./fx/SectionLabel";
import SplitHeading from "./fx/SplitHeading";

// La comunidad autónoma sobra en móvil: va en un span que el CSS oculta (.story-region).
const REGION = /, (?:Comunidad Valenciana|Valencian Community)/;
const splitRegion = (location) => {
  const match = location.match(REGION);
  if (!match) return location;
  return (
    <>
      {location.slice(0, match.index)}
      <span className="story-region">{match[0]}</span>
      {location.slice(match.index + match[0].length)}
    </>
  );
};

// Cada puesto: ficha a la izquierda (logo, cargo, fechas) y, a la derecha, un
// bloque compacto por proyecto con su nombre, de qué va, cifras y 1–3 puntos.
const ExperiencePanel = ({ index, experience }) => (
  <article className="story-panel">
    <div className="story-meta">
      <img className="story-logo" src={experience.icon} alt={experience.company_name} loading="lazy" />
      <h3>{experience.title}</h3>
      <p className="mono-line">{experience.date}</p>
      <p className="story-where">{splitRegion(experience.location)}</p>
    </div>

    <div className="story-groups">
      {experience.groups.map((group, g) => (
        <section key={`exp-${index}-g-${g}`} className="story-group">
          <div className="story-group-head">
            <h4>
              {group.name}
              <span>{group.kind}</span>
            </h4>
            <ul className="story-metrics">
              {group.metrics.map((metric) => (
                <li key={metric}>{metric}</li>
              ))}
            </ul>
          </div>
          <ul className="story-points">
            {group.items.map((item, i) => (
              <li key={`exp-${index}-g-${g}-${i}`}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </article>
);

// Patrón "story": en escritorio la sección se ancla y cada experiencia entra
// lateralmente sobre la anterior, con un raíl de progreso debajo.
const Experience = () => {
  const { t, data } = useLanguage();
  const sectionRef = useRef(null);
  const barRef = useRef(null);
  const timelineRef = useRef(null);
  const [active, setActive] = useState(0);
  const experiences = data.experiences;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const panels = Array.from(sectionRef.current.querySelectorAll(".story-panel"));

      mm.add(DESKTOP_MOTION, () => {
        gsap.set(panels.slice(1), { autoAlpha: 0, xPercent: 18 });

        let tl = null;
        tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: sectionRef.current,
            // Se ancla un envoltorio a ancho completo (no la <section>, para no
            // romper el DOM de React, ni .story-stage, que se centra con margin auto).
            pin: sectionRef.current.querySelector(".story-pin"),
            start: "top top",
            end: () => `+=${panels.length * window.innerHeight * 0.9}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
            snap: { snapTo: "labels", duration: { min: 0.2, max: 0.6 }, ease: "power1.inOut" },
            onUpdate: (self) => {
              gsap.set(barRef.current, { scaleX: self.progress });
              if (!tl) return;
              // Progreso del scroll, no tl.time(): con scrub el timeline va con retraso.
              const time = self.progress * tl.duration();
              let current = 0;
              panels.forEach((_, i) => {
                if (time >= tl.labels[`p${i}`] - 0.5) current = i;
              });
              setActive(current);
            },
          },
        });

        tl.addLabel("p0").to({}, { duration: 0.6 });
        panels.forEach((panel, i) => {
          if (i === 0) return;
          tl.to(panels[i - 1], { autoAlpha: 0, xPercent: -18, duration: 1 })
            .to(panel, { autoAlpha: 1, xPercent: 0, duration: 1 }, "<0.15")
            .from(panel.querySelectorAll("li"), { autoAlpha: 0, x: 40, stagger: 0.08, duration: 0.6 }, "<0.3")
            .addLabel(`p${i}`)
            .to({}, { duration: 0.6 });
        });
        timelineRef.current = tl;

        reveal(
          panels[0].querySelectorAll(".story-meta > *, li"),
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.8, ease: "power3.out" },
          { trigger: sectionRef.current, start: "top 60%" }
        );

        return () => {
          timelineRef.current = null;
          setActive(0);
        };
      });

      // Táctil: cada panel se monta mientras sube por la pantalla y las
      // pastillas de arriba marcan en cuál estás.
      mm.add(COMPACT_MOTION, () => {
        panels.forEach((panel, i) => {
          reveal(
            panel,
            { y: 60, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" },
            { trigger: panel, start: "top 85%" }
          );
          gsap.fromTo(
            panel.querySelectorAll(".story-meta > *, .story-points li"),
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              stagger: 0.06,
              ease: "none",
              immediateRender: true,
              scrollTrigger: { trigger: panel, start: "top 85%", end: "top 45%", scrub: 0.4 },
            }
          );
          ScrollTrigger.create({
            trigger: panel,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (self) => self.isActive && setActive(i),
          });
        });
      });
    },
    // Solo depende del número de puestos: al cambiar de idioma se reutilizan los
    // mismos nodos y el pin no se rehace (rehacerlo descoloca toda la página).
    { scope: sectionRef, dependencies: [experiences.length], revertOnUpdate: true }
  );

  const goTo = (index) => {
    const tl = timelineRef.current;
    const st = tl?.scrollTrigger;
    if (!st) {
      sectionRef.current?.querySelectorAll(".story-panel")[index]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }
    const progress = tl.labels[`p${index}`] / tl.duration();
    window.scrollTo({ top: st.start + progress * (st.end - st.start), behavior: "smooth" });
  };

  return (
    <section id="experience" ref={sectionRef} data-bg="paper" className="story">
      <div className="story-pin">
        <div className="story-stage">
          <div className="story-head">
            <SectionLabel index={6} label={t("sections.experience")} />
            <SplitHeading as="h2" text={t("experience.title")} className="display story-title select-none" />
          </div>

          <div className="story-chips">
            {experiences.map((experience, index) => (
              <button
                key={experience.id}
                type="button"
                onClick={() => goTo(index)}
                className={index === active ? "is-active" : ""}
              >
                {String(index + 1).padStart(2, "0")} · {experience.company_name.split(" ")[0]}
              </button>
            ))}
          </div>

          <div className="story-panels">
            {experiences.map((experience, index) => (
              <ExperiencePanel key={experience.id} index={index} experience={experience} />
            ))}
          </div>

          <div className="story-rail">
            <div className="story-steps">
              {experiences.map((experience, index) => (
                <button
                  key={experience.id}
                  type="button"
                  onClick={() => goTo(index)}
                  className={index === active ? "is-active" : ""}
                >
                  {String(index + 1).padStart(2, "0")} · {experience.company_name.split(" ")[0]}
                </button>
              ))}
            </div>
            <div className="story-progress" aria-hidden="true">
              <i ref={barRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
