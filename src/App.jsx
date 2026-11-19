import { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useLanguage } from "./context/LanguageContext";
import { socials } from "./constants";
import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Skills,
  Projects,
  Footer,
  WebsWall,
  Formacion,
} from "./components";
import BgController from "./components/fx/BgController";
import LanguageScrollKeeper from "./components/fx/LanguageScrollKeeper";
import Grain from "./components/fx/Grain";
import Intro from "./components/Intro";
import ErrorBoundary from "./components/fx/ErrorBoundary";

const Demos = lazy(() => import("./components/Demos"));

// Glifo de WhatsApp en línea (sin imágenes externas); hereda el color del texto.
const WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

const App = () => {
  const { t } = useLanguage();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 500);
  const [isTablet, setIsTablet] = useState(window.innerWidth > 500 && window.innerWidth <= 1100);
  const [showMessage, setShowMessage] = useState(true);
  const [buttonStyles, setButtonStyles] = useState({ bottom: "8px", right: "8px" });
  const footerRef = useRef(null);
  const pageRef = useRef(null);

  const updateButtonStyles = useCallback(() => {
    if (!footerRef.current) return;
    const footerRect = footerRef.current.getBoundingClientRect();
    const footerIsVisible = footerRect.top < window.innerHeight;

    setButtonStyles((prev) => {
      const next = footerIsVisible
        ? { bottom: "60px", right: "8px" }
        : { bottom: "8px", right: "8px" };
      return prev.bottom === next.bottom ? prev : next;
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 500);
      setIsTablet(window.innerWidth > 500 && window.innerWidth <= 1100);
    };

    updateButtonStyles();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateButtonStyles();
        ticking = false;
      });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [updateButtonStyles]);

  useEffect(() => {
    const timer = setTimeout(() => setShowMessage(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <div ref={pageRef} className="relative z-0 flow-root" style={{ backgroundColor: "var(--paper)" }}>
        <Grain />
        <Intro />
        <Navbar />

        <Hero />
        <About />
        <Skills />
        <Projects />
        <ErrorBoundary>
          <WebsWall />
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={null}>
            <Demos />
          </Suspense>
        </ErrorBoundary>
        <Experience />
        <Formacion />
        <Contact />
        <div className="w-full" ref={footerRef}>
          <Footer />
        </div>

        <BgController targetRef={pageRef} />
        <LanguageScrollKeeper />

        {/* Botón flotante de WhatsApp */}
        {!isMobile && !isTablet && (
          <div
            className="fixed z-50"
            style={{
              bottom: buttonStyles.bottom,
              right: buttonStyles.right,
            }}
          >
            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="wa"
            >
              <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
                <path d={WA_PATH} />
              </svg>
              {showMessage && <span className="wa-bubble">{t("whatsapp.message")}</span>}
            </a>
          </div>
        )}
      </div>
      <ToastContainer theme="light" />
    </BrowserRouter>
  );
};

export default App;
