import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../utils/gsap";
import { finishIntro } from "../utils/intro";
import NMark from "./fx/NMark";

// Pantalla inicial: la «n» de Noel se dibuja, se rellena, parpadea, vuela hasta
// el logo del menú y se abre la cortina. Dura ≈2,3 s. Clic o Escape la saltan.
const Intro = () => {
  const [done, setDone] = useState(() => Boolean(window.__introDone));
  const root = useRef(null);
  const mark = useRef(null);

  useGSAP(
    () => {
      if (done || !root.current) return undefined;

      const html = document.documentElement;
      const previousOverflow = html.style.overflow;
      html.style.overflow = "hidden";

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        html.style.overflow = previousOverflow;
        finishIntro();
        setDone(true);
        ScrollTrigger.refresh();
      };

      const path = mark.current.querySelector("path");
      // El destino se mide cuando arranca el vuelo (no antes): el menú ya está montado.
      const target = () => document.querySelector("#nav-mark svg");
      const delta = () => {
        const from = mark.current.getBoundingClientRect();
        const to = target()?.getBoundingClientRect();
        if (!to) return { x: 0, y: 0, scale: 1 };
        return {
          x: to.left + to.width / 2 - (from.left + from.width / 2),
          y: to.top + to.height / 2 - (from.top + from.height / 2),
          scale: to.width / from.width,
        };
      };

      const tl = gsap.timeline({ onComplete: finish });
      tl.to(path, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" }) // se dibuja
        .to(path, { fillOpacity: 1, duration: 0.4, ease: "none" }, ">-0.2") // se rellena
        .to(mark.current, { opacity: 0.35, duration: 0.06, repeat: 3, yoyo: true, ease: "steps(1)" }) // parpadeo
        .to(
          mark.current,
          { x: () => delta().x, y: () => delta().y, scale: () => delta().scale, duration: 0.8, ease: "power4.inOut" }
        ) // vuela al logo del menú
        .to(path, { strokeOpacity: 0, duration: 0.3, ease: "none" }, "<")
        .fromTo(
          root.current,
          { clipPath: "inset(0% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "power4.inOut" },
          "<0.1"
        ); // cortina hacia arriba

      const skip = () => {
        tl.kill();
        finish();
      };
      const onKey = (event) => event.key === "Escape" && skip();
      window.addEventListener("keydown", onKey);
      root.current.addEventListener("click", skip);
      const node = root.current;

      return () => {
        window.removeEventListener("keydown", onKey);
        node.removeEventListener("click", skip);
        html.style.overflow = previousOverflow;
      };
    },
    { scope: root, dependencies: [done] }
  );

  if (done) return null;

  return (
    <div ref={root} className="intro" role="presentation" aria-hidden="true">
      <div ref={mark} className="intro-mark">
        <NMark />
      </div>
    </div>
  );
};

export default Intro;
