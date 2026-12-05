import { useRef, lazy, Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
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

const App = () => {
  const pageRef = useRef(null);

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
        <div className="w-full">
          <Footer />
        </div>

        <BgController targetRef={pageRef} />
        <LanguageScrollKeeper />
      </div>
      <ToastContainer theme="light" />
    </BrowserRouter>
  );
};

export default App;
