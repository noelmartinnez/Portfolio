import { useRef } from "react";
import { gsap, useGSAP, ANY_MOTION } from "../../utils/gsap";

// Cifra grande que sube contando al entrar en pantalla. El valor final real está
// siempre en el DOM (lectores de pantalla y sin motion); el número animado es decorativo.
const StatCounter = ({ value, prefix = "", suffix = "", label }) => {
  const root = useRef(null);
  const numRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(ANY_MOTION, () => {
        const counter = { n: 0 };
        // Se escribe en el DOM (no en el estado) para no re-renderizar por fotograma.
        numRef.current.textContent = "0";
        gsap.to(counter, {
          n: value,
          duration: 1.6,
          ease: "power3.out",
          snap: { n: 1 },
          onUpdate: () => {
            numRef.current.textContent = String(counter.n);
          },
          onComplete: () => {
            numRef.current.textContent = String(value);
          },
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: root, dependencies: [value], revertOnUpdate: true }
  );

  return (
    <div className="stat" ref={root}>
      <span className="sr-only">
        {prefix}
        {value}
        {suffix}
      </span>
      <p className="stat-num" aria-hidden="true">
        {prefix && <span className="stat-affix">{prefix}</span>}
        <span ref={numRef}>{value}</span>
        {suffix && <span className="stat-affix">{suffix}</span>}
      </p>
      <p className="stat-label">{label}</p>
    </div>
  );
};

export default StatCounter;
