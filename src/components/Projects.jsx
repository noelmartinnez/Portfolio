import { useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { gsap, useGSAP, ANY_MOTION, reveal } from "../utils/gsap";
import SectionLabel from "./fx/SectionLabel";
import SplitHeading from "./fx/SplitHeading";
import ProjectPanel from "./fx/ProjectPanel";

const pad = (n) => String(n).padStart(2, "0");

// Lista vertical (≤1100 px): al cerrarse el proyecto de arriba todo sube y la
// cabecera tocada se saldría de la pantalla. Mientras dura la transición se
// compensa el scroll para que la cabecera se quede donde estaba, bajo el dedo.
const STACKED = "(max-width: 1100px)";
const KEEP_MS = 750;

const keepInPlace = (el) => {
  if (!el || !window.matchMedia(STACKED).matches) return;
  const target = el.getBoundingClientRect().top;
  const start = performance.now();
  const step = (now) => {
    const drift = el.getBoundingClientRect().top - target;
    // "instant": el html tiene scroll-behavior: smooth y el ajuste llegaría tarde.
    if (Math.abs(drift) > 0.5) window.scrollBy({ top: drift, behavior: "instant" });
    if (now - start < KEEP_MS) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

// Acordeón "Things I've built": una sola tarjeta abierta a la vez; las demás son
// tiras verticales. En ≤1100 px pasa a lista vertical.
const Projects = () => {
  const { t, data } = useLanguage();
  const projects = data.projects;
  const [open, setOpen] = useState(0);
  const root = useRef(null);
  const heads = useRef([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(ANY_MOTION, () => {
        reveal(
          root.current.querySelectorAll("[data-rv]"),
          { y: 40, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, ease: "power4.out", stagger: 0.12 },
          { trigger: root.current.querySelector(".pa"), start: "top 88%" }
        );
      });
    },
    { scope: root }
  );

  // Flechas / Inicio / Fin mueven el foco entre cabeceras; Enter o Espacio abre.
  const onKeyDown = (event, index) => {
    const last = projects.length - 1;
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    heads.current[next]?.focus();
  };

  return (
    <section id="projects" ref={root} data-bg="paper" className="projects">
      <div className="sec-head">
        <SectionLabel index={3} label={t("sections.projects")} />
        <SplitHeading as="h2" text={t("projects.title")} className="display sec-title" />
      </div>

      <div className="pa-wrap">
        <div className="pa" data-rv style={{ "--others": projects.length - 1 }}>
          {projects.map((project, index) => {
            const isOpen = index === open;
            return (
              <article key={project.id} className={`pa-item${isOpen ? " is-open" : ""}`}>
                <h3 className="pa-head">
                  <button
                    type="button"
                    id={`pa-h-${project.id}`}
                    ref={(el) => {
                      heads.current[index] = el;
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`pa-p-${project.id}`}
                    onClick={() => {
                      if (index === open) return;
                      keepInPlace(heads.current[index]);
                      setOpen(index);
                    }}
                    onKeyDown={(event) => onKeyDown(event, index)}
                  >
                    <span className="pa-num">{pad(index + 1)}</span>
                    <span className="pa-title">{project.name}</span>
                    <span className="pa-plus" aria-hidden="true">
                      +
                    </span>
                  </button>
                </h3>

                <div id={`pa-p-${project.id}`} role="region" aria-labelledby={`pa-h-${project.id}`} className="pa-body">
                  <div className="pa-copy">
                    <p className="pa-meta">{project.tags.map((tag) => `#${tag.name}`).join(" · ")}</p>
                    <p className="pa-name display" aria-hidden="true">
                      {project.name}
                    </p>
                    <p className="pa-blurb">{project.blurb}</p>
                    <ul className="pa-bullets">
                      {project.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <a
                      className="btn btn-ink pa-link"
                      href={project.source_code_link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("projects.viewOnGithub")} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  <ProjectPanel id={project.id} file={project.file} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
