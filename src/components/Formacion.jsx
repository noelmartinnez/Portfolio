import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { gsap, useGSAP, ANY_MOTION, reveal } from "../utils/gsap";
import SectionLabel from "./fx/SectionLabel";
import SplitHeading from "./fx/SplitHeading";

// Fila del expediente: año · título · entidad · dato. Con enlace, toda la fila es el enlace.
const Row = ({ year, title, entity, detail, href, label }) => {
  const content = (
    <>
      <span className="exp-year">{year}</span>
      <span className="exp-title">{title}</span>
      <span className="exp-entity">{entity}</span>
      <span className="exp-detail">{detail}</span>
      <span className="exp-arrow" aria-hidden="true">
        {href ? "↗" : ""}
      </span>
    </>
  );

  return (
    <li>
      {href ? (
        <a className="exp-row" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title} · ${label}`}>
          {content}
        </a>
      ) : (
        <div className="exp-row">{content}</div>
      )}
    </li>
  );
};

const Group = ({ title, children }) => (
  <div className="exp-group" data-rv>
    <h3>{title}</h3>
    <ul className="exp-list">{children}</ul>
  </div>
);

// Grado, certificados e idiomas como un expediente en filas, de más a menos reciente.
const Formacion = () => {
  const { t, data } = useLanguage();
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(ANY_MOTION, () => {
        reveal(
          root.current.querySelectorAll("[data-rv]"),
          { y: 36, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, ease: "power4.out", stagger: 0.12 },
          { trigger: root.current.querySelector(".exp-group"), start: "top 88%" }
        );
      });
    },
    { scope: root }
  );

  const credential = t("formacion.credential");

  return (
    <section id="formacion" ref={root} data-bg="paper" className="formacion">
      <div className="formacion-inner">
        <SectionLabel index={7} label={t("sections.education")} />
        <SplitHeading as="h2" text={t("formacion.title")} className="display formacion-title" />

        <Group title={t("formacion.degree")}>
          {data.educacion.map((edu) => (
            <Row key={edu.id} year={edu.date} title={edu.degree} entity={edu.institution} detail={edu.details} />
          ))}
        </Group>

        <Group title={t("formacion.certs")}>
          {data.certificados.map((cert) => (
            <Row
              key={cert.id}
              year={cert.year}
              title={cert.name}
              entity={cert.issuer}
              href={cert.source_code_link}
              label={credential}
              detail={credential}
            />
          ))}
        </Group>

        <Group title={t("formacion.langs")}>
          {data.idiomas.map((idioma) => (
            <Row
              key={idioma.id}
              year={idioma.year ?? "—"}
              title={idioma.name}
              entity={idioma.issuer ?? ""}
              detail={idioma.id === "spanish" ? t("formacion.native") : idioma.level}
              href={idioma.source_code_link}
              label={credential}
            />
          ))}
        </Group>
      </div>
    </section>
  );
};

export default Formacion;
