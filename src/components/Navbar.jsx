import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../constants";
import { useLanguage } from "../context/LanguageContext";
import NMark from "./fx/NMark";

// Selector de idioma como texto: ES | EN (sin banderas).
const LangSwitch = ({ lang, setLanguage, t }) => (
  <div className="nav-lang">
    {["es", "en"].map((code, i) => (
      <Fragment key={code}>
        {i > 0 && <span aria-hidden="true">|</span>}
        <button
          type="button"
          onClick={() => setLanguage(code)}
          aria-pressed={lang === code}
          aria-label={`${code.toUpperCase()} · ${t(`lang.${code}`)}`}
          title={t(`lang.${code}`)}
          className={lang === code ? "is-active" : ""}
        >
          {code.toUpperCase()}
        </button>
      </Fragment>
    ))}
  </div>
);

// Los ids de ancla viven a veces en la <section> y a veces en un <span> interno
// (SectionWrapper): se resuelve siempre a la sección que los contiene.
const resolveSection = (id) => {
  const el = document.getElementById(id);
  return el?.closest("section") ?? el;
};

const goTop = () => window.scrollTo({ top: 0, behavior: "instant" });

const NavBar = () => {
  const { t, lang, setLanguage } = useLanguage();
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  // Arriba del todo la píldora se funde con el fondo; al bajar vuelve a ser blanca.
  const [atTop, setAtTop] = useState(() => window.scrollY < 24);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const bar = useRef(null);

  // Con el menú abierto se bloquea el scroll de detrás y se cierra con Escape.
  useEffect(() => {
    if (!toggle) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => event.key === "Escape" && setToggle(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [toggle]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll-spy: la sección que cruza la franja central del viewport es la activa.
  useEffect(() => {
    const visible = new Set();
    const observed = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = observed.get(entry.target);
          if (!id) return;
          if (entry.isIntersecting) visible.add(id);
          else visible.delete(id);
        });
        // navLinks sigue el orden de la página: si hubiera dos, gana la de más abajo.
        const current = [...navLinks].reverse().find((link) => visible.has(link.id));
        setActive(current ? current.id : "");
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    const scan = () =>
      navLinks.forEach(({ id }) => {
        const el = resolveSection(id);
        if (el && !observed.has(el)) {
          observed.set(el, id);
          io.observe(el);
        }
      });
    scan();
    // Algunas secciones se montan de forma perezosa (Demos): se reintenta unos segundos.
    const timer = setInterval(scan, 1000);
    const stop = setTimeout(() => clearInterval(timer), 12000);

    return () => {
      clearInterval(timer);
      clearTimeout(stop);
      io.disconnect();
    };
  }, []);

  // Barra de progreso de scroll: se escribe directo en el DOM (sin setState).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
      setAtTop(window.scrollY < 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const isMobile = windowWidth <= 1100;

  return (
    <header className={atTop ? "is-top" : ""}>
      <div ref={bar} className="nav-progress" aria-hidden="true" />

      <Link id="nav-mark" to="/" className="nav-mark" aria-label="Noel Martínez" onClick={goTop}>
        {/* Gira la cara, no el enlace: el área de hover se queda fija (ver .nav-mark-face). */}
        <span className="nav-mark-face">
          <NMark />
        </span>
      </Link>

      {isMobile ? (
        <>
          <div className="nav-pill is-compact">
            <LangSwitch lang={lang} setLanguage={setLanguage} t={t} />
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={toggle}
              aria-controls="nav-sheet"
              className="nav-menu"
              onClick={() => setToggle(!toggle)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {toggle ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>

          <div
            id="nav-sheet"
            className={`nav-sheet${toggle ? " is-open" : ""}`}
            onClick={() => setToggle(false)}
            aria-hidden={!toggle}
          >
            <ul>
              {navLinks.map((link, index) => (
                <li key={link.id} style={{ "--i": index }}>
                  <a
                    href={`#${link.id}`}
                    className={active === link.id ? "is-active" : ""}
                    tabIndex={toggle ? 0 : -1}
                    onClick={() => setToggle(false)}
                  >
                    <span className="n">{String(index + 1).padStart(2, "0")}</span>
                    {t(link.titleKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <>
          <nav className="nav-pill" aria-label="Principal">
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={active === link.id ? "is-active" : ""}
                    aria-current={active === link.id ? "true" : undefined}
                  >
                    {t(link.titleKey)}
                  </a>
                </li>
              ))}
            </ul>
            <LangSwitch lang={lang} setLanguage={setLanguage} t={t} />
          </nav>
        </>
      )}
    </header>
  );
};

export default NavBar;
